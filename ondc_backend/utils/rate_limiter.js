// In-memory store for rate limiting
const otpRequestCooldowns = new Map(); // phone -> timestamp
const ipRequestCounts = new Map();     // ip -> { count, windowStart }

function checkOtpRateLimit(phone, ip) {
  const now = Date.now();
  
  // 1. 60-second cooldown per phone number
  const lastRequestTime = otpRequestCooldowns.get(phone);
  if (lastRequestTime && (now - lastRequestTime) < 60000) {
    const secondsRemaining = Math.ceil((60000 - (now - lastRequestTime)) / 1000);
    return {
      allowed: false,
      reason: `Please wait ${secondsRemaining} seconds before requesting a new OTP.`
    };
  }

  // 2. IP rate limit: max 5 requests per hour (3,600,000 ms)
  const ipData = ipRequestCounts.get(ip) || { count: 0, windowStart: now };
  if (now - ipData.windowStart > 3600000) {
    ipData.count = 0;
    ipData.windowStart = now;
  }
  
  if (ipData.count >= 5) {
    return {
      allowed: false,
      reason: 'IP rate limit exceeded. Maximum 5 OTP requests per hour allowed.'
    };
  }

  // Update records
  otpRequestCooldowns.set(phone, now);
  ipData.count += 1;
  ipRequestCounts.set(ip, ipData);

  return { allowed: true };
}

module.exports = {
  checkOtpRateLimit
};
