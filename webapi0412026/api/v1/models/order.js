// מודל של הזמנה
const mongoose = require('mongoose');

const OrderSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  Oid: Number,
  Uid: Number, // המשתמש שביצע את ההזמנה
  Products: [
    {
      Pid: Number,
      Quantity: Number,
    },
  ],
  Total: Number,
  Status: String,
  OrderDate: { type: Date, default: Date.now },
});

const OrderModel = mongoose.model('order', OrderSchema, 'order');

module.exports = OrderModel;
