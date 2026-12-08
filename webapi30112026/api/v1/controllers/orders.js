// קונטרולר של Order – אותה לוגיקה כמו בקונטרולר של המוצרים
const mongoose = require('mongoose');
const Order = require('../models/order');

module.exports = {
  GetAll: (req, res) => {
    Order.find()
      .then((items) => {
        res.status(200).json(items);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  GetByID: (req, res) => {
    const id = req.params.id;
    Order.find({ Oid: id })
      .then((item) => {
        if (item.length === 0) {
          return res
            .status(404)
            .json({ message: `Order with id ${id} not found` });
        }
        res.status(200).json(item);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Insert: (req, res) => {
    const obj = new Order({
      _id: new mongoose.Types.ObjectId(),
      ...req.body,
    });
    obj
      .save()
      .then((result) => {
        res.status(201).json({ message: 'Order inserted', order: result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Update: (req, res) => {
    const id = req.params.id;
    Order.updateOne({ Oid: id }, { $set: req.body })
      .then((result) => {
        if (result.matchedCount === 0) {
          return res
            .status(404)
            .json({ message: `Order with id ${id} not found` });
        }
        res.status(200).json({ message: `Order ${id} updated`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  Delete: (req, res) => {
    const id = req.params.id;
    Order.deleteOne({ Oid: id })
      .then((result) => {
        if (result.deletedCount === 0) {
          return res
            .status(404)
            .json({ message: `Order with id ${id} not found` });
        }
        res.status(200).json({ message: `Order ${id} deleted`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },
};
