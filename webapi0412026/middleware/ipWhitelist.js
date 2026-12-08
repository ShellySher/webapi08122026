// שכבת ביניים (middleware) לאבטחה – מאפשרת כניסה רק לכתובות IP מוגדרות מראש
// רשימת הכתובות המורשות נמצאת במשתנה הסביבה ALLOWED_IPS (מופרדות בפסיק).
// ברירת מחדל: localhost בלבד.

const allowedIPs = (process.env.ALLOWED_IPS || '127.0.0.1,::1')
  .split(',')
  .map((ip) => ip.trim())
  .filter((ip) => ip !== '');

// Node מציג כתובות IPv4 דרך IPv6 בצורה ‎::ffff:127.0.0.1 – מנרמלים לצורה רגילה
function normalizeIP(ip) {
  if (!ip) return '';
  if (ip.startsWith('::ffff:')) return ip.substring(7);
  return ip;
}

function ipWhitelist(req, res, next) {
  const clientIP = normalizeIP(req.ip || req.socket.remoteAddress);

  if (allowedIPs.includes(clientIP)) {
    // הכתובת מורשית – ממשיכים לשכבה הבאה / לניתוב
    return next();
  }

  // הכתובת אינה מורשית – מחזירים 403
  console.log(`Blocked request from IP: ${clientIP}`);
  return res.status(403).json({
    error: 'Forbidden',
    message: `Access denied for IP ${clientIP}`,
  });
}

module.exports = ipWhitelist;
