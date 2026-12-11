const Category = require('../models/category.model');

const createCategory = async (categoryData) => {
  try {
    return await Category.create(categoryData);
  } catch (error) {
    throw new Error('Error creating category');
  }
};

const getCategoryById = async (categoryId) => {
  try {
    return await Category.findById(categoryId);
  } catch (error) {
    throw new Error('Error fetching category by ID');
  }
};

const getAllCategories = async () => {
  try {
    return await Category.find({});
  } catch (error) {
    throw new Error('Error fetching categories');
  }
};

const updateCategory = async (categoryId, categoryData) => {
  try {
    return await Category.findByIdAndUpdate(categoryId, categoryData, { new: true });
  } catch (error) {
    throw new Error('Error updating category');
  }
};

const deleteCategory = async (categoryId) => {
  try {
    return await Category.findByIdAndDelete(categoryId);
  } catch (error) {
    throw new Error('Error deleting category');
  }
};

module.exports = {
  createCategory,
  getCategoryById,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
