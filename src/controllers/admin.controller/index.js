const adminBusiness = require('../../business.layer/admin.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const token = await adminBusiness.login(username, password);
    successResponse(res, { token }, 200);
  } catch (error) {
    errorResponse(res, error.message, 500);
  }
};

const addCategory = async (req, res) => {
  try {
    const { category } = req.body;
    await adminBusiness.addCategory(category);
    successResponse(res, { message: 'Category added successfully' }, 201);
  } catch (error) {
    errorResponse(res, error.message, 500);
  }
};

const getCategories = async (req, res) => {
  try {
    const categories = await adminBusiness.getCategories();
    successResponse(res, { categories }, 200);
  } catch (error) {
    errorResponse(res, error.message, 500);
  }
};

module.exports = {
  login,
  addCategory,
  getCategories,
};
