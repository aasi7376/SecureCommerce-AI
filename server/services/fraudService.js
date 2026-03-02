const axios = require('axios');

const analyzeTransaction = async (transactionData) => {
  try {
    const response = await axios.post(`${process.env.ML_SERVICE_URL}/predict`, {
      amount: transactionData.amount,
      customerId: transactionData.customerId,
      ipAddress: transactionData.ipAddress,
      paymentMethod: transactionData.paymentMethod,
      location: transactionData.location,
    });
    return response.data;
  } catch (error) {
    console.error('ML Service unavailable, using fallback scoring');
    return fallbackScoring(transactionData);
  }
};

const fallbackScoring = (tx) => {
  let score = 0;
  if (tx.amount > 5000) score += 0.3;
  if (tx.amount > 10000) score += 0.2;
  if (!tx.ipAddress) score += 0.2;
  if (!tx.location) score += 0.1;
  return {
    score: Math.min(score, 1),
    isFraud: score >= 0.7,
    explanation: { reason: 'rule-based fallback scoring' },
  };
};

module.exports = { analyzeTransaction };