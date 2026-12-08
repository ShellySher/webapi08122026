// ניתובים של מוצרים – קובץ ניתובים נפרד שמחובר לאפליקציה תחת /product
const express = require('express');
const router = express.Router();
const {
  GettAllProducts,
  GetProductbyID,
  InsertProduct,
  UpdateProduct,
  DeleteProduct,
} = require('../controllers/products');

router.get('/', GettAllProducts);
router.get('/:prodid', GetProductbyID);
router.post('/', InsertProduct);
router.patch('/:prodid', UpdateProduct);
router.delete('/:prodid', DeleteProduct);

module.exports = router;
