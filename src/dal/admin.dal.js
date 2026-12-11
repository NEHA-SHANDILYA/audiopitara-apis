const Admin = require('../models/admin.model');

const getUserByUsername = async (username) => {
  return Admin.findOne({ username });
};

const addCategory = async (category) => {
  // Implement logic to add a category to the database
  // Example: 
  // const newCategory = new CategoryModel({ name: category });
  // await newCategory.save();
};

const getCategories = async () => {
  // Implement logic to retrieve all categories from the database
  // Example: 
  // return CategoryModel.find();
};

module.exports = {
  getUserByUsername,
  addCategory,
  getCategories,
};
