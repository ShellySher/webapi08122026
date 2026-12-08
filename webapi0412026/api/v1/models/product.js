// מודל של מוצר – סכימה + מודל של mongoose (כמו במדריך Nodejs)
const mongoose = require('mongoose');

const ProductSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  Pid: Number,
  Pname: String,
  Price: Number,
  Pdesc: String,
  Category: String,
});

const ProductModel = mongoose.model('product', ProductSchema, 'product');

module.exports = ProductModel;
