// קישור לספריית פרוטוקול עבודה באינטרנט
const http = require('http');
// קישור לאפליקציה שכתבנו בקובץ החיצוני
const app = require('./app');
const port = process.env.PORT || 3000;
// יצירת אובייקט מסוג שרת אינטרנט
const server = http.createServer(app);
// הפעלת השרת
server.listen(port, () => {
  console.log(`server started - http://localhost:${port}`);
});
