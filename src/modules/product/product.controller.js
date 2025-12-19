import { Category } from "../../../db/models/category.js";
import { Product } from "../../../db/models/Product.js";

 const uploadProductImages = async (req, res) => {
  try {
    const { name, price, description, categoryId } = req.body;

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No image uploaded"
      });
    }
    console.log();
    
    const category = await Category.findByPk(categoryId);
    console.log(category);
    
    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found"
      });
    }

    const product = await Product.create({
      name,
      price,
      description,
      image: req.file.path,
      CategoryId: categoryId
    });

    res.status(201).json({
      success: true,
      product
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};


const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        {
          model: Category,
          attributes: ['id', 'name'] 
        }
      ]
    });

    res.status(200).json({
      success: true,
      products
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};


const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};



const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, description } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }


    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;


    if (req.file) {
      product.image = req.file.path;
    }

    await product.save();

    res.status(200).json({ success: true, product });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    await product.destroy();

    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


const changeProductStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const product = await Product.findByPk(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    console.log(product.toJSON().status);

    
    product.status =status || product.toJSON().status;
    await product.save();

    res.status(200).json({ success: true, product });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export {
    uploadProductImages,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,
    changeProductStatus
    
}