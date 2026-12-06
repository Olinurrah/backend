// Temporary product data

const Product = require("../models/product");

// GET all products
const getProducts = async (req, res) => {
    const products = await Product.find();
    res.json(products);
};

// Get single product by ID

const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

          if(!product){
        return res.status(404).json({
            message: "Product not found"
        });
    }
        res.json(product);
    }
    catch (error) {
        res.status(400).json({
            message: "Invalid product ID"
        })
    }
    
}

// POST - create a new product
const createProduct = async (req, res) => {
    try{

    
    const {name, price, category, stock } = req.body;


    // Validate product name
    if(!name || typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({
            message: "Product name is required"
        })
    }

    // price validate
    if(typeof price !== "number" || price <= 0 ){
        return res.status(400).json({
            message: "Price must be a positive number"
        });
    }
    // validate category
    if(!category ||  typeof name !== "string" || category.trim() === "") {
        return res.status(400).json({
            message: "Product category is required"
        })
    }

// create product in MongoDB

    const newProduct = await Product.create({
        
        name: name.trim(),
        price,
        category: category.trim(),
        stock
    });

    res.status(201).json({
        message: "Product added successfully",
        product: newProduct
    });
    }catch (error) {
          res.status(500).json({
               message: error.message
         });
    }
    };
// PUT - Update complete product
const updateProduct = async (req, res) => {
    try{
    
    const {name, price, category , stock} = req.body;

    if(!name || typeof name !== "string" || !name.trim() || 
    typeof price !== "number" || price <= 0 ||
    !category || typeof category.trim() !== "string" || !category.trim() ||
    !Number.isInteger(stock) || stock <0 ) {
        return res.status(400).json({
            message: "Valid name, price and category stock are required"
        })
    }
     const updatedProduct = await Product.findByIdAndUpdate(
        req.params.id,
        {
        name: name.trim(),
        price,
        category: category.trim(),
        stock
     },
     {
        new:true,
        runValidators: true
        }
    );
     if(!updateProduct){
        return res.status(404).json({
            message:"Product not found"
        });
     }
     res.json({
        message: "Product updated successfully",
        product: updateProduct
     });

   
} catch (error) {
    res.status(400).json({
        message: "Invalid product ID or update data"
    });
}
};

// PATCH - Partially update product
const patchProduct = async (req, res) => {
    try{
    

const allowedFields = ["name", "price", "category", "stock"];
const updateData = {};

for(const field of allowedFields){
    if(req.body[field] !== undefined){
        updateData[field] = req.body[field] 
    }
}

if(Object.keys(updateData).length === 0) {
    return res.status(400).json({
        message: "No valid fields provided"
    })
}

// const fields = Object.keys(updateData);


    // if (fields.length === 0 || fields.some(field => !allowedFields.includes(field))) {
    //     return res.status(400).json({ message: "Invalid update fields" });
    // }

    // if (updateData.name !== undefined &&
    //     (typeof updateData.name !== "string" || !updateData.name.trim())) {
    //     return res.status(400).json({ message: "Invalid product name" });
    // }

    // if (updateData.price !== undefined &&
    //     (typeof updateData.price !== "number" || updateData.price <= 0)) {
    //     return res.status(400).json({ message: "Invalid product price" });
    // }

    // if (updateData.category !== undefined &&
    //     (typeof updateData.category !== "string" || !updateData.category.trim())) {
    //     return res.status(400).json({ message: "Invalid product category" });
    // }

    // if (updateData.name !== undefined) updateData.name = updateData.name.trim();
    // if (updateData.category !== undefined) updateData.category = updateData.category.trim();

    // const updatedProduct = productModel.patchProduct(id, updateData);
     const updatedProduct= await Product.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
            new: true,
            runValidators:true
        }
     )
    if (!updatedProduct) {
        return res.status(404).json({ message: "Product not found" });
    }

    res.json({
        message: "Product partially updated",
        product: updatedProduct
    });
   
    }catch(error) {
        res.status(400).json({
            message: error.message
        })
    }
}
// DELETE - Remove a product
const deleteProduct = async (req, res) => {

    try{
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );
    
    
    if (!deletedProduct) {
        return res.status(404).json({
             message: "Product not found" });
    }

    res.json({
        message: "Product deleted successfully",
        product: deletedProduct
    });

    
}catch(error) {
    res.status(400).json({
        message:"Invalid Product ID"
    })
}
}
// Export controllers
module.exports = {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    patchProduct,
    deleteProduct
};