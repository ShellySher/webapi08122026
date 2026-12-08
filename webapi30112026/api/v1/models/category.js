// מודל של קטגוריה
const mongoose = require('mongoose');

const CategorySchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  Cid: Number,
  Cname: String,
  Cdesc: String,
});

const CategoryModel = mongoose.model('category', CategorySchema, 'category');

module.exports = CategoryModel;
