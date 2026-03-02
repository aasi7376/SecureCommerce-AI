export const formatCurrency = (amount, currency = 'USD') =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amount);

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

export const getRiskLevel = (score) => {
  if (score >= 0.9) return { level: 'critical', color: '#ef4444' };
  if (score >= 0.7) return { level: 'high', color: '#f97316' };
  if (score >= 0.4) return { level: 'medium', color: '#f59e0b' };
  return { level: 'low', color: '#10b981' };
};

export const truncate = (str, n = 12) =>
  str?.length > n ? str.slice(0, n) + '...' : str;