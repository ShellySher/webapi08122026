// מודל של משתמש
const mongoose = require('mongoose');

const UserSchema = mongoose.Schema({
  _id: mongoose.Schema.Types.ObjectId,
  Uid: Number,
  Uname: String,
  Email: String,
  Phone: String,
  City: String,
});

const UserModel = mongoose.model('user', UserSchema, 'user');

module.exports = UserModel;
