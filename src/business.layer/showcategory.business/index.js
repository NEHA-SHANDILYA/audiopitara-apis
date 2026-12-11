const CategoryDAL = require('../../dal/showcategory.dal');

const addCategory = async (categoryData) => {
  try {
    return await CategoryDAL.addCategory(categoryData);
  } catch (error) {
    throw error;
  }
};

const getCategoryById = async (categoryId) => {
  try {
    return await CategoryDAL.getCategoryById(categoryId);
  } catch (error) {
    throw error;
  }
};

const getAllCategories = async () => {
  try {
    return await CategoryDAL.getAllCategories();
  } catch (error) {
    throw error;
  }
};

const updateCategory = async (categoryId, updateData) => {
  try {
    return await CategoryDAL.updateCategory(categoryId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteCategory = async (categoryId) => {
  try {
    return await CategoryDAL.deleteCategory(categoryId);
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
