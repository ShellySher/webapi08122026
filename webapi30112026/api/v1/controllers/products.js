// קונטרולר של מוצרים – הלוגיקה של כל אחת מנקודות הקצה
const mongoose = require('mongoose');
const Product = require('../models/product');

module.exports = {
  // GET /product – כל המוצרים
  GettAllProducts: (req, res) => {
    Product.find()
      .then((products) => {
        res.status(200).json(products);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  // GET /product/:prodid – מוצר בודד לפי Pid
  GetProductbyID: (req, res) => {
    const prodid = req.params.prodid;
    Product.find({ Pid: prodid })
      .then((product) => {
        if (product.length === 0) {
          return res
            .status(404)
            .json({ message: `Product with id ${prodid} not found` });
        }
        res.status(200).json(product);
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  // POST /product – הוספת מוצר חדש (הנתונים בגוף הבקשה)
  InsertProduct: (req, res) => {
    const productobj = new Product({
      _id: new mongoose.Types.ObjectId(),
      Pid: req.body.Pid,
      Pname: req.body.Pname,
      Price: req.body.Price,
      Pdesc: req.body.Pdesc,
      Category: req.body.Category,
    });
    productobj
      .save()
      .then((result) => {
        res.status(201).json({ message: 'Product inserted', product: result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  // PATCH /product/:prodid – עדכון מוצר
  UpdateProduct: (req, res) => {
    const prodid = req.params.prodid;
    Product.updateOne({ Pid: prodid }, { $set: req.body })
      .then((result) => {
        if (result.matchedCount === 0) {
          return res
            .status(404)
            .json({ message: `Product with id ${prodid} not found` });
        }
        res.status(200).json({ message: `Product ${prodid} updated`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },

  // DELETE /product/:prodid – מחיקת מוצר
  DeleteProduct: (req, res) => {
    const prodid = req.params.prodid;
    Product.deleteOne({ Pid: prodid })
      .then((result) => {
        if (result.deletedCount === 0) {
          return res
            .status(404)
            .json({ message: `Product with id ${prodid} not found` });
        }
        res.status(200).json({ message: `Product ${prodid} deleted`, result });
      })
      .catch((err) => {
        res.status(500).json({ error: err.message });
      });
  },
};
