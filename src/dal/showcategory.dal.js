const ShowCategory = require('../models/showcategory.model');

const addCategory = async (categoryData) => {
  try {
    const newCategory = new ShowCategory(categoryData);
    return await newCategory.save();
  } catch (error) {
    throw error;
  }
};

const getCategoryById = async (categoryId) => {
  try {
    const category = await ShowCategory.findOne({ '_id': categoryId }) || 
                     await ShowCategory.findOne({ 'sub_category._id': categoryId });

    return category;
  } catch (error) {
    throw error;
  }
};


const getAllCategories = async () => {
  try {
    return await ShowCategory.find();
  } catch (error) {
    throw error;
  }
};

const updateCategory = async (categoryId, updateData) => {
  try {
    return await ShowCategory.findByIdAndUpdate(categoryId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteCategory = async (categoryId) => {
  try {
    return await ShowCategory.findByIdAndDelete(categoryId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addCategory,
  getCategoryById,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
