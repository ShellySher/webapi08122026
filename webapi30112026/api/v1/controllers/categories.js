// קונטרולר של Category – אותה לוגיקה כמו בקונטרולר של המוצרים
const mongoose = require('mongoose');
const Category = require('../models/category');

module.exports = {
  GetAll: (req, res) => {
    Category.find()
      .then((items) => {
        res.status(200).json(items);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  GetByID: (req, res) => {
    const id = req.params.id;
    Category.find({ Cid: id })
      .then((item) => {
        if (item.length === 0) {
          return res
            .status(404)
            .json({ message: `Category with id ${id} not found` });
        }
        res.status(200).json(item);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Insert: (req, res) => {
    const obj = new Category({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    obj
      .save()
      .then((result) => {
        res.status(201).json({ message: 'Category inserted', category: result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Update: (req, res) => {
    const id = req.params.id;
    Category.updateOne({ Cid: id }, { $set: req.body })
      .then((result) => {
        if (result.matchedCount === 0) {
          return res
            .status(404)
            .json({ message: `Category with id ${id} not found` });
        }
        res.status(200).json({ message: `Category ${id} updated`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Delete: (req, res) => {
    const id = req.params.id;
    Category.deleteOne({ Cid: id })
      .then((result) => {
        if (result.deletedCount === 0) {
          return res
            .status(404)
            .json({ message: `Category with id ${id} not found` });
        }
        res.status(200).json({ message: `Category ${id} deleted`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },
};
