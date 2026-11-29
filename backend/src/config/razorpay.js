const Razorpay = require('razorpay');

let razorpayInstance = null;

const getRazorpayInstance = () => {
  const keyId = (process.env.RAZORPAY_KEY_ID || '').trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || '').trim();

  if (!keyId || !keySecret) {
    return null;
  }

  if (!razorpayInstance || razorpayInstance.key_id !== keyId) {
    try {
      razorpayInstance = new Razorpay({
        key_id: keyId,
        key_secret: keySecret
      });
    } catch (e) {
      console.warn('[Razorpay] Initialization warning:', e.message);
      return null;
    }
  }

  return razorpayInstance;
};

module.exports = { getRazorpayInstance };
