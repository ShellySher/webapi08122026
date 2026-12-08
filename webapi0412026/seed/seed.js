// הוספת מסמכים (רשומות) לאוספים product, user, order, category בבסיס הנתונים ecomm
// הרצה: npm run seed   (מתוך תיקיית השורש של הפרויקט)
require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');

const Product = require('../api/v1/models/product');
const User = require('../api/v1/models/user');
const Order = require('../api/v1/models/order');
const Category = require('../api/v1/models/category');

const mongoDB = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/ecomm';
const oid = () => new mongoose.Types.ObjectId();

const categories = [
  { _id: oid(), Cid: 1, Cname: 'tools', Cdesc: 'כלי עבודה ידניים' },
  { _id: oid(), Cid: 2, Cname: 'power-tools', Cdesc: 'כלי עבודה חשמליים' },
  { _id: oid(), Cid: 3, Cname: 'garden', Cdesc: 'ציוד לגינה' },
  { _id: oid(), Cid: 4, Cname: 'safety', Cdesc: 'ציוד בטיחות' },
];

const products = [
  { _id: oid(), Pid: 1, Pname: 'Hammer', Price: 45, Pdesc: 'פטיש פלדה', Category: 'tools' },
  { _id: oid(), Pid: 2, Pname: 'Screwdriver', Price: 20, Pdesc: 'מברג פיליפס', Category: 'tools' },
  { _id: oid(), Pid: 3, Pname: 'Drill', Price: 350, Pdesc: 'מקדחה חשמלית', Category: 'power-tools' },
  { _id: oid(), Pid: 4, Pname: 'Ladder', Price: 280, Pdesc: 'סולם אלומיניום', Category: 'garden' },
  { _id: oid(), Pid: 5, Pname: 'Gloves', Price: 25, Pdesc: 'כפפות עבודה', Category: 'safety' },
];

const users = [
  { _id: oid(), Uid: 1, Uname: 'Shelly Sher', Email: 'shelly@example.com', Phone: '050-0000001', City: 'Tel Aviv' },
  { _id: oid(), Uid: 2, Uname: 'Dana Levi', Email: 'dana@example.com', Phone: '050-0000002', City: 'Haifa' },
  { _id: oid(), Uid: 3, Uname: 'Avi Cohen', Email: 'avi@example.com', Phone: '050-0000003', City: 'Jerusalem' },
];

const orders = [
  { _id: oid(), Oid: 1, Uid: 1, Products: [{ Pid: 1, Quantity: 2 }], Total: 90, Status: 'delivered' },
  { _id: oid(), Oid: 2, Uid: 2, Products: [{ Pid: 3, Quantity: 1 }, { Pid: 5, Quantity: 3 }], Total: 425, Status: 'shipped' },
  { _id: oid(), Oid: 3, Uid: 3, Products: [{ Pid: 2, Quantity: 4 }], Total: 80, Status: 'pending' },
];

async function seed() {
  await mongoose.connect(mongoDB);
  console.log(`connected to ${mongoose.connection.name}`);

  // מנקים את האוספים לפני ההוספה כדי שההרצה תהיה עקבית
  await Promise.all([
    Product.deleteMany({}),
    User.deleteMany({}),
    Order.deleteMany({}),
    Category.deleteMany({}),
  ]);

  await Category.insertMany(categories);
  await Product.insertMany(products);
  await User.insertMany(users);
  await Order.insertMany(orders);

  for (const [name, Model] of [
    ['category', Category],
    ['product', Product],
    ['user', User],
    ['order', Order],
  ]) {
    console.log(`${name}: ${await Model.countDocuments()} documents`);
  }

  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
