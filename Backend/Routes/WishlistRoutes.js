const express = require('express');
const router = express.Router();

const WishlistController= require('../Controller/WishlistController');


router.post('/wadd',WishlistController .Createwishlist)


router.get('/wget', WishlistController.getwishlist)

router.put('/wput/:id', WishlistController.updatewishlist)

router.delete('/wdelete/:id',  WishlistController.Deletewishlist)

module.exports = router