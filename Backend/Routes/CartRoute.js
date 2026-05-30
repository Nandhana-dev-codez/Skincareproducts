const express = require('express');
const router = express.Router();

const CartController = require('../Controller/CartController');


router.post('/add', CartController.Createcart);


router.get('/gets', CartController.getcart)

router.put('/put/:id', CartController.updatecart)

router.delete('/delete/:id',  CartController.Deletecart)

module.exports = router