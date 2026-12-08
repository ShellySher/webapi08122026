// התחברות לבסיס הנתונים MongoDB באמצעות mongoose
const mongoose = require('mongoose');

// מחרוזת התחברות – נלקחת מקובץ .env (MONGO_URI), וברירת מחדל: מונגו מקומי, בסיס נתונים ecomm
const mongoDB =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecomm';

function connectDB() {
  mongoose.connect(mongoDB);
  const db = mongoose.connection;
  db.on('connected', () => {
    console.log('connected successfully to db');
  });
  db.on('error', console.error.bind(console, 'MongoDB connection error:'));
  return db;
}

module.exports = connectDB;
