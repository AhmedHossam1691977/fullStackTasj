import { Category } from "../../../db/models/category.js";


const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const category = await Category.create({ name });
    res.status(201).json({ success: true, category });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


const getAllCategories = async (req, res) => {
  try {
    const categories = await Category.findAll();
    res.status(200).json({ success: true, categories });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


const getSingleCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    res.status(200).json({ success: true, category });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }

    category.name = name || category.name;
    await category.save();

    res.status(200).json({ success: true, category });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};


const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const category = await Category.findByPk(id);
    if (!category) {
      return res.status(404).json({ success: false, message: "Category not found" });
    }
    await category.destroy();
    res.status(200).json({ success: true, message: "Category deleted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export {
  createCategory,
  getAllCategories,
  getSingleCategory,
  updateCategory,
  deleteCategory
};
