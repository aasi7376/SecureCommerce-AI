from flask import Flask, request, jsonify
import numpy as np
import os
import json
import random
from sklearn.ensemble import IsolationForest, RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
import joblib

app = Flask(__name__)

# ─── Feature Engineering ───
def extract_features(data):
    amount = float(data.get('amount', 0))
    has_ip = 1 if data.get('ipAddress') else 0
    has_location = 1 if data.get('location') else 0
    has_device = 1 if data.get('deviceInfo') else 0

    payment_risk = {
        'credit_card': 0.1,
        'debit_card': 0.1,
        'paypal': 0.2,
        'bank_transfer': 0.3,
        'crypto': 0.8,
        'wire_transfer': 0.7,
    }
    payment_score = payment_risk.get(data.get('paymentMethod', ''), 0.3)

    features = [
        amount,
        np.log1p(amount),
        has_ip,
        has_location,
        has_device,
        payment_score,
        1 if amount > 10000 else 0,
        1 if amount > 5000 else 0,
        1 if amount > 1000 else 0,
        payment_score * (1 - has_ip),
    ]
    return np.array(features).reshape(1, -1)

# ─── Generate Training Data ───
def generate_training_data(n_samples=1000):
    X, y = [], []
    for _ in range(n_samples):
        is_fraud = random.random() < 0.2
        if is_fraud:
            amount = random.uniform(5000, 50000)
            has_ip = random.random() < 0.3
            has_location = random.random() < 0.3
            has_device = random.random() < 0.4
            payment_score = random.choice([0.7, 0.8, 0.3])
        else:
            amount = random.uniform(10, 3000)
            has_ip = random.random() < 0.95
            has_location = random.random() < 0.9
            has_device = random.random() < 0.95
            payment_score = random.choice([0.1, 0.1, 0.2])

        features = [
            amount,
            np.log1p(amount),
            int(has_ip),
            int(has_location),
            int(has_device),
            payment_score,
            1 if amount > 10000 else 0,
            1 if amount > 5000 else 0,
            1 if amount > 1000 else 0,
            payment_score * (1 - int(has_ip)),
        ]
        X.append(features)
        y.append(int(is_fraud))

    return np.array(X), np.array(y)

# ─── Train Models ───
def train_models():
    print("Training ML models...")
    X, y = generate_training_data(1000)

    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)

    # Logistic Regression
    lr_model = LogisticRegression(random_state=42, max_iter=1000)
    lr_model.fit(X_scaled, y)

    # Random Forest
    rf_model = RandomForestClassifier(n_estimators=100, random_state=42)
    rf_model.fit(X_scaled, y)

    # Isolation Forest (anomaly detection)
    iso_model = IsolationForest(contamination=0.2, random_state=42)
    iso_model.fit(X_scaled)

    # Save models
    os.makedirs('model', exist_ok=True)
    joblib.dump(lr_model, 'model/lr_model.pkl')
    joblib.dump(rf_model, 'model/rf_model.pkl')
    joblib.dump(iso_model, 'model/iso_model.pkl')
    joblib.dump(scaler, 'model/scaler.pkl')

    print("✅ Models trained and saved!")
    return lr_model, rf_model, iso_model, scaler

# ─── Load or Train Models ───
def load_models():
    try:
        lr_model = joblib.load('model/lr_model.pkl')
        rf_model = joblib.load('model/rf_model.pkl')
        iso_model = joblib.load('model/iso_model.pkl')
        scaler = joblib.load('model/scaler.pkl')
        print("✅ Models loaded from disk!")
        return lr_model, rf_model, iso_model, scaler
    except:
        return train_models()

lr_model, rf_model, iso_model, scaler = load_models()

# ─── Routes ───
@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        "status": "ok",
        "service": "SecureCommerce ML Service",
        "models": ["LogisticRegression", "RandomForest", "IsolationForest"],
        "version": "2.0.0"
    })

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.json
        if not data:
            return jsonify({"error": "No data provided"}), 400

        features = extract_features(data)
        features_scaled = scaler.transform(features)

        # Get predictions from all models
        lr_prob = lr_model.predict_proba(features_scaled)[0][1]
        rf_prob = rf_model.predict_proba(features_scaled)[0][1]
        iso_score = iso_model.decision_function(features_scaled)[0]
        iso_prob = 1 / (1 + np.exp(iso_score))

        # Ensemble - weighted average
        ensemble_score = (lr_prob * 0.35) + (rf_prob * 0.45) + (iso_prob * 0.20)
        ensemble_score = float(np.clip(ensemble_score, 0, 1))

        is_fraud = ensemble_score >= 0.7
        confidence = round(abs(ensemble_score - 0.5) * 2, 4)

        # Risk factors explanation
        risk_factors = []
        amount = float(data.get('amount', 0))

        if amount > 10000:
            risk_factors.append({"factor": "Very high amount", "impact": "high", "score": 0.4})
        elif amount > 5000:
            risk_factors.append({"factor": "High amount", "impact": "medium", "score": 0.25})

        if not data.get('ipAddress'):
            risk_factors.append({"factor": "Missing IP address", "impact": "medium", "score": 0.15})

        if not data.get('location'):
            risk_factors.append({"factor": "Missing location", "impact": "low", "score": 0.1})

        if data.get('paymentMethod') in ['crypto', 'wire_transfer']:
            risk_factors.append({"factor": "High-risk payment method", "impact": "high", "score": 0.3})

        if not risk_factors:
            risk_factors.append({"factor": "No significant risk factors", "impact": "none", "score": 0})

        return jsonify({
            "score": round(ensemble_score, 4),
            "isFraud": is_fraud,
            "confidence": confidence,
            "explanation": {
                "ensemble_score": round(ensemble_score, 4),
                "model_scores": {
                    "logistic_regression": round(lr_prob, 4),
                    "random_forest": round(rf_prob, 4),
                    "isolation_forest": round(iso_prob, 4),
                },
                "risk_factors": risk_factors,
                "threshold": 0.7
            }
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/retrain', methods=['POST'])
def retrain():
    try:
        global lr_model, rf_model, iso_model, scaler
        lr_model, rf_model, iso_model, scaler = train_models()
        return jsonify({
            "message": "Models retrained successfully",
            "status": "success",
            "version": "2.0.1"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/model-info', methods=['GET'])
def model_info():
    return jsonify({
        "models": [
            {"name": "Logistic Regression", "weight": 0.35, "type": "supervised"},
            {"name": "Random Forest", "weight": 0.45, "type": "supervised"},
            {"name": "Isolation Forest", "weight": 0.20, "type": "unsupervised"},
        ],
        "features": [
            "amount", "log_amount", "has_ip",
            "has_location", "has_device",
            "payment_risk_score", "amount_gt_10k",
            "amount_gt_5k", "amount_gt_1k",
            "combined_risk"
        ],
        "threshold": 0.7,
        "training_samples": 1000
    })

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8000, debug=True)
