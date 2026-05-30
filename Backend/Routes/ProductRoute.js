

const express = require('express');
const router = express.Router();

const ProductController = require('../Controller/ProductController');


router.post('/create', ProductController.Createproduct);


router.get('/allposts', ProductController.getproduct)

router.put('/updatepost/:id', ProductController.updateproduct)

router.delete('/deletepost/:id',  ProductController.Deleteproduct)

module.exports = router