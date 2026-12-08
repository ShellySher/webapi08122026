<div dir="rtl">

# webapi08122026

**סטודנטית:** שלי שר
**קורס:** Node.js – המרצה ירון לפידות

הפרויקט מרכז את כל מה שלמדנו בקורס עד עכשיו, מחולק לתיקיות לפי המשימות:

| תיקייה | מה יש בה | מקור המשימה |
|---|---|---|
| `01-js-basics/` | תרגיל כרטיס כניסה + 5 תרגילי פונקציות אנונימיות, חץ ו-Callback | תרגיל הגשה 21.10, עבודת בית 27.10 |
| `02-http-server/` | שרת HTTP עם המודול המובנה `http` בלבד (בלי Express), מוצרים של חנות בזיכרון | עבודת בית 11.11 – הקמת שרת http ב-node js |
| `ecommerce-web-api/` | שרת Express בסיסי: `app.js` + `server.js`, ניתוב לשורש | מדריך 19.11 – שרת http מבוסס אקספרס |
| `webapi30112026/` | Express Web API עם ניתובים, קונטרולרים ומודלים, מחובר ל-MongoDB | עבודת בית 26.11 |
| `webapi0412026/` | כמו הקודם + שכבת ביניים לאבטחה לפי כתובות IP + סקריפט להוספת מסמכים לאוספים product, user, order, category בבסיס הנתונים ecomm | עבודת בית 4.12 |

## התקנה

```bash
npm install
```

כדי לעבוד מול MongoDB: מעתיקים את `.env.example` לקובץ `.env` ומעדכנים את `MONGO_URI`
(ברירת המחדל היא מונגו מקומי: `mongodb://127.0.0.1:27017/ecomm`).

## איך מריצים כל חלק

### 1. תרגילי JavaScript

```bash
npm run js:ticket     # מחשבון כרטיס כניסה
npm run js:ex1        # פונקציה אנונימית בתוך משתנה
npm run js:ex2        # המרה לפונקציית חץ
npm run js:ex3        # העברת פונקציה כפרמטר
npm run js:ex4        # Callback – חישוב מע"מ
npm run js:ex5        # Callback על כל איבר במערך
```

### 2. שרת HTTP (מודול http מובנה) – פורט 3000

```bash
npm run start:http
```

| בקשה | תיאור |
|---|---|
| `GET /ping` | בדיקת חיים – מחזיר `{ "message": "pong", "time": ... }` |
| `GET /` | רשימת הנתיבים |
| `GET /about` | מידע על השרת |
| `GET /products` | כל המוצרים |
| `GET /products?category=tools` | סינון לפי קטגוריה (query string) |
| `GET /products?minPrice=30&maxPrice=300` | סינון לפי טווח מחירים |
| `GET /products?search=ham` | חיפוש לפי שם |
| `GET /products/:id` | מוצר בודד |
| `POST /products` | הוספת מוצר – גוף הבקשה JSON, למשל `{ "name": "Saw", "category": "tools", "price": 60, "quantity": 8 }` |
| `PUT /products/:id` | עדכון מוצר – גוף הבקשה JSON |
| `DELETE /products/:id` | מחיקת מוצר |

נתיב לא קיים מחזיר 404 עם `{ "error": "Not Found" }`.

### 3. שרת Express בסיסי (ecommerce-web-api) – פורט 3000

```bash
npm run start:express
```

`GET /` מחזיר `{ "Message": "My Ecommerce Api App" }` עם סטטוס 200.

### 4. webapi30112026 – פורט 3000

```bash
npm run seed                 # מוסיף מסמכים לבסיס הנתונים (פעם אחת)
npm run start:webapi30112026
```

### 5. webapi0412026 – פורט 3000 (ברירת המחדל של `npm start`)

```bash
npm run seed
npm start
```

**מבנה התיקיות** (זהה בשתי תיקיות ה-webapi):

```
webapi0412026/
├── app.js                      # אפליקציית Express: שכבות ביניים וחיבור הניתובים
├── server.js                   # שרת http שטוען את app
├── db.js                       # התחברות ל-MongoDB עם mongoose
├── middleware/
│   └── ipWhitelist.js          # שכבת ביניים לאבטחה – רק ב-webapi0412026
├── seed/
│   └── seed.js                 # הוספת מסמכים לאוספים
└── api/
    └── v1/
        ├── routes/             # ניתובים: products, users, orders, categories
        ├── controllers/        # הלוגיקה של כל נקודת קצה
        └── models/             # סכימות ומודלים של mongoose
```

**נתיבי ה-API** (לכל אחד מ-`product`, `user`, `order`, `category`):

| בקשה | תיאור |
|---|---|
| `GET /product` | כל המוצרים |
| `GET /product/:prodid` | מוצר לפי Pid |
| `POST /product` | הוספת מוצר |
| `PATCH /product/:prodid` | עדכון מוצר |
| `DELETE /product/:prodid` | מחיקת מוצר |
| `GET /user`, `GET /user/:id`, `POST /user`, `PATCH /user/:id`, `DELETE /user/:id` | אותו דבר למשתמשים (לפי Uid) |
| `GET /order`, `GET /order/:id`, `POST /order`, `PATCH /order/:id`, `DELETE /order/:id` | אותו דבר להזמנות (לפי Oid) |
| `GET /category`, `GET /category/:id`, `POST /category`, `PATCH /category/:id`, `DELETE /category/:id` | אותו דבר לקטגוריות (לפי Cid) |

**שכבת הביניים לאבטחה (webapi0412026):** כל בקשה עוברת קודם ב-`ipWhitelist`.
אם כתובת ה-IP של הפונה לא נמצאת ברשימה `ALLOWED_IPS` (ברירת מחדל `127.0.0.1,::1`) – מוחזר 403 Forbidden.

**האוספים בבסיס הנתונים ecomm:** `product` (5 מסמכים), `user` (3), `order` (3), `category` (4) – נוספים עם `npm run seed`.

> הערה: כל השרתים משתמשים בפורט 3000 כברירת מחדל. כדי להריץ כמה במקביל: `PORT=3001 npm run start:http`

</div>
