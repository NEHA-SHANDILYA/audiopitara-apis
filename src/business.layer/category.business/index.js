const categoryDAL = require('../../dal/category.dal');

const createCategory = async (categoryData) => {
  return await categoryDAL.createCategory(categoryData);
};

const getCategoryById = async (categoryId) => {
  return await categoryDAL.getCategoryById(categoryId);
};

const getAllCategories = async () => {
  return await categoryDAL.getAllCategories();
};

const updateCategory = async (categoryId, categoryData) => {
  // Add any business logic/validation before calling the DAL
  return await categoryDAL.updateCategory(categoryId, categoryData);
};

const deleteCategory = async (categoryId) => {
  return await categoryDAL.deleteCategory(categoryId);
};

module.exports = {
  createCategory,
  getCategoryById,
  getAllCategories,
  updateCategory,
  deleteCategory,
};
