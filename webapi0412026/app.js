// אפליקציית Express – עבודת בית webapi0412026
// כל הניתובים והתיקיות שנלמדו: api/v1/routes, api/v1/controllers, api/v1/models
// כולל שכבת ביניים לאבטחה – כניסה רק לכתובות IP מוגדרות מראש (כפי שביצענו בשיעור)
require('dotenv').config({ quiet: true });

const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./db');
const ipWhitelist = require('./middleware/ipWhitelist');

const ProductRouter = require('./api/v1/routes/products');
const UserRouter = require('./api/v1/routes/users');
const OrderRouter = require('./api/v1/routes/orders');
const CategoryRouter = require('./api/v1/routes/categories');

const app = express();

// התחברות לבסיס הנתונים
connectDB();

// שכבות ביניים בסיסיות מהמדריך: לוג (morgan), cors, קריאת גוף הבקשה
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// שכבת ביניים לאבטחה – בדיקת כתובת ה-IP של הפונה
app.use(ipWhitelist);

// ניתוב לשורש המערכת
app.get('/', (req, res) => {
  res.status(200).json({
    Message: 'My Ecommerce Api App',
    project: 'webapi0412026',
    routes: ['/product', '/user', '/order', '/category'],
  });
});

// חיבור קבצי הניתוב לאפליקציה
app.use('/product', ProductRouter);
app.use('/user', UserRouter);
app.use('/order', OrderRouter);
app.use('/category', CategoryRouter);

// נתיב שלא נמצא
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

module.exports = app;
