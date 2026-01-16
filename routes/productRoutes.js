const express = require('express')
const router = express.Router()
require("dotenv").config();
const productController = require('../controllers/productController')

//Root

//Create
router.post('/products', productController.createProduct)

//Read All Products | Advanced Querying
router.get('/products', productController.viewAllProducts)

//Read Singular Product By ID
router.get('/products/:id', productController.viewProduct)

//Update
router.put('/products/:id', productController.editProduct)

//Delete
router.delete('/products/:id', productController.deleteProduct)

module.exports = router