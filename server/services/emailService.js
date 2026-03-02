const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

// Send fraud alert email
const sendFraudAlert = async ({ to, transactionId, amount, fraudScore, severity, customerId }) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      console.log('Email not configured, skipping email alert');
      return;
    }

    const transporter = createTransporter();

    const severityColor = {
      critical: '#ef4444',
      high: '#f97316',
      medium: '#f59e0b',
      low: '#10b981',
    }[severity] || '#ef4444';

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4ff; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 32px rgba(124,58,237,0.15); }
          .header { background: linear-gradient(135deg, #7c3aed, #06b6d4); padding: 32px; text-align: center; }
          .header h1 { color: white; font-size: 24px; margin: 0; }
          .header p { color: rgba(255,255,255,0.8); margin: 8px 0 0; }
          .badge { display: inline-block; background: rgba(255,255,255,0.2); color: white; padding: 4px 12px; border-radius: 999px; font-size: 12px; font-weight: 700; margin-top: 12px; }
          .body { padding: 32px; }
          .alert-box { background: ${severityColor}15; border: 2px solid ${severityColor}40; border-radius: 14px; padding: 20px; margin-bottom: 24px; text-align: center; }
          .alert-title { color: ${severityColor}; font-size: 20px; font-weight: 800; margin-bottom: 4px; }
          .alert-sub { color: #6b7280; font-size: 14px; }
          .details { background: #f8faff; border-radius: 14px; padding: 20px; margin-bottom: 24px; }
          .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #e8eeff; }
          .detail-row:last-child { border-bottom: none; }
          .detail-label { color: #6b7280; font-size: 13px; font-weight: 600; }
          .detail-value { color: #1e1b4b; font-size: 13px; font-weight: 700; }
          .score-bar { background: #e8eeff; border-radius: 999px; height: 8px; margin-top: 8px; overflow: hidden; }
          .score-fill { height: 100%; border-radius: 999px; background: ${severityColor}; width: ${fraudScore * 100}%; }
          .footer { background: #f8faff; padding: 20px 32px; text-align: center; }
          .footer p { color: #9ca3af; font-size: 12px; margin: 0; }
          .btn { display: inline-block; background: linear-gradient(135deg,#7c3aed,#06b6d4); color: white; padding: 12px 28px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 14px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🛡️ SecureCommerce AI</h1>
            <p>Fraud Detection Alert</p>
            <span class="badge">🚨 ${severity.toUpperCase()} SEVERITY</span>
          </div>
          <div class="body">
            <div class="alert-box">
              <div class="alert-title">⚠️ Fraudulent Transaction Detected</div>
              <div class="alert-sub">Immediate review recommended</div>
            </div>
            <div class="details">
              <div class="detail-row">
                <span class="detail-label">Transaction ID</span>
                <span class="detail-value">${transactionId?.slice(0, 18)}...</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Customer ID</span>
                <span class="detail-value">${customerId}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Amount</span>
                <span class="detail-value" style="color:#ef4444">$${parseFloat(amount).toLocaleString()}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Severity</span>
                <span class="detail-value" style="color:${severityColor}">${severity.toUpperCase()}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">Fraud Score</span>
                <span class="detail-value">${(fraudScore * 100).toFixed(1)}%</span>
              </div>
            </div>
            <div style="margin-bottom:24px">
              <p style="font-size:13px;color:#6b7280;margin-bottom:8px">Fraud Risk Level</p>
              <div class="score-bar">
                <div class="score-fill"></div>
              </div>
            </div>
            <p style="color:#6b7280;font-size:14px;text-align:center">
              Login to your dashboard to review and resolve this alert.
            </p>
            <div style="text-align:center">
              <a href="http://localhost:3000/alerts" class="btn">View Alert Dashboard →</a>
            </div>
          </div>
          <div class="footer">
            <p>SecureCommerce AI — Intelligent E-Commerce Security Platform</p>
            <p style="margin-top:4px">This is an automated security alert. Do not reply to this email.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"SecureCommerce AI 🛡️" <${process.env.EMAIL_USER}>`,
      to,
      subject: `🚨 [${severity.toUpperCase()}] Fraud Alert — Transaction $${parseFloat(amount).toLocaleString()}`,
      html,
    });

    console.log(`✅ Fraud alert email sent to ${to}`);
  } catch (error) {
    console.error('Email send failed:', error.message);
  }
};

// Send welcome email on registration
const sendWelcomeEmail = async ({ to, name, organizationName }) => {
  try {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) return;

    const transporter = createTransporter();

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; background: #f0f4ff; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 20px; overflow: hidden; box-shadow: 0 8px 32px rgba(124,58,237,0.15); }
          .header { background: linear-gradient(135deg, #7c3aed, #06b6d4); padding: 40px 32px; text-align: center; }
          .header h1 { color: white; font-size: 28px; margin: 0 0 8px; }
          .header p { color: rgba(255,255,255,0.85); font-size: 15px; margin: 0; }
          .body { padding: 40px 32px; }
          .welcome { text-align: center; margin-bottom: 32px; }
          .welcome h2 { font-size: 22px; color: #1e1b4b; margin-bottom: 8px; }
          .welcome p { color: #6b7280; font-size: 14px; line-height: 1.7; }
          .features { display: grid; gap: 14px; margin: 24px 0; }
          .feature { background: #f8faff; border-radius: 14px; padding: 16px; border-left: 4px solid #7c3aed; }
          .feature h4 { color: #1e1b4b; font-size: 14px; margin: 0 0 4px; }
          .feature p { color: #6b7280; font-size: 13px; margin: 0; }
          .btn { display: block; background: linear-gradient(135deg,#7c3aed,#06b6d4); color: white; padding: 14px 28px; border-radius: 12px; text-decoration: none; font-weight: 700; font-size: 15px; margin: 24px auto 0; text-align: center; max-width: 240px; }
          .footer { background: #f8faff; padding: 20px 32px; text-align: center; }
          .footer p { color: #9ca3af; font-size: 12px; margin: 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>🛡️ Welcome to SecureCommerce AI</h1>
            <p>Your fraud protection is now active</p>
          </div>
          <div class="body">
            <div class="welcome">
              <h2>Hello, ${name}! 👋</h2>
              <p>Your organization <strong>${organizationName}</strong> is now set up and ready to go. Start monitoring your transactions and detecting fraud in real-time.</p>
            </div>
            <div class="features">
              <div class="feature">
                <h4>🤖 AI Fraud Detection</h4>
                <p>Every transaction is analyzed by our ML ensemble model in real-time</p>
              </div>
              <div class="feature">
                <h4>🔔 Live Alerts</h4>
                <p>Get instant notifications when suspicious activity is detected</p>
              </div>
              <div class="feature">
                <h4>📊 Analytics Dashboard</h4>
                <p>Deep insights into your fraud trends and risk patterns</p>
              </div>
            </div>
            <a href="http://localhost:3000" class="btn">Go to Dashboard →</a>
          </div>
          <div class="footer">
            <p>SecureCommerce AI — Intelligent E-Commerce Security Platform</p>
          </div>
        </div>
      </body>
      </html>
    `;

    await transporter.sendMail({
      from: `"SecureCommerce AI 🛡️" <${process.env.EMAIL_USER}>`,
      to,
      subject: `🎉 Welcome to SecureCommerce AI — ${organizationName}`,
      html,
    });

    console.log(`✅ Welcome email sent to ${to}`);
  } catch (error) {
    console.error('Welcome email failed:', error.message);
  }
};

module.exports = { sendFraudAlert, sendWelcomeEmail };