// ניתובים של order – מחובר לאפליקציה תחת /order
const express = require('express');
const router = express.Router();
const controller = require('../controllers/orders');

router.get('/', controller.GetAll);
router.get('/:id', controller.GetByID);
router.post('/', controller.Insert);
router.patch('/:id', controller.Update);
router.delete('/:id', controller.Delete);

module.exports = router;
