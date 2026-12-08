// קונטרולר של User – אותה לוגיקה כמו בקונטרולר של המוצרים
const mongoose = require('mongoose');
const User = require('../models/user');

module.exports = {
  GetAll: (req, res) => {
    User.find()
      .then((items) => {
        res.status(200).json(items);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  GetByID: (req, res) => {
    const id = req.params.id;
    User.find({ Uid: id })
      .then((item) => {
        if (item.length === 0) {
          return res
            .status(404)
            .json({ message: `User with id ${id} not found` });
        }
        res.status(200).json(item);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Insert: (req, res) => {
    const obj = new User({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    obj
      .save()
      .then((result) => {
        res.status(201).json({ message: 'User inserted', user: result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Update: (req, res) => {
    const id = req.params.id;
    User.updateOne({ Uid: id }, { $set: req.body })
      .then((result) => {
        if (result.matchedCount === 0) {
          return res
            .status(404)
            .json({ message: `User with id ${id} not found` });
        }
        res.status(200).json({ message: `User ${id} updated`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Delete: (req, res) => {
    const id = req.params.id;
    User.deleteOne({ Uid: id })
      .then((result) => {
        if (result.deletedCount === 0) {
          return res
            .status(404)
            .json({ message: `User with id ${id} not found` });
        }
        res.status(200).json({ message: `User ${id} deleted`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },
};
