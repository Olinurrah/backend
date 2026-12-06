const express =require("express");

// Create a router
 const router = express.Router();

 const productController = require("../controllers/productController");


// Temporary product database (JavaScript Array)
// let products = [
//   {
//     id: 1,
//     name: "Black Sneakers",
//     price: 1500,
//     category: "Shoes"
//   },
//   {
//     id: 2,
//     name: "Blue T-Shirt",
//     price: 800,
//     category: "Clothing"
//   }
// ];

// GET all products
router.get("/", productController.getProducts);

// GET single product by ID
router.get("/:id", productController.getProductById);


// POST - Create a new product
router.post("/", productController.createProduct);


// PUT - Update complete product
router.put("/:id", productController.updateProduct);



// PATCH - Partially update product
router.patch("/:id", productController.patchProduct);


// DELETE - Remove a product

router.delete("/:id", productController.deleteProduct);

// Export router
module.exports = router;