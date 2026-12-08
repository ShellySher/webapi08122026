// קישור לספריית אקספרס
const express = require('express');
// יצירת מופע של אקספרס
const app = express();

// ניתוב בודד לשורש המערכת – מחזיר סטטוס 200 וקובץ JSON
app.get('/', (req, res) => {
  res.status(200).json({ Message: 'My Ecommerce Api App' });
});

// ייצוא המודול כדי שניתן יהיה לבצע require מקבצים אחרים
module.exports = app;
