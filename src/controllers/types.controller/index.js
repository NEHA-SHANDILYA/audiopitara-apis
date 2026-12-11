const TypesBusiness = require('../../business.layer/types.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const addTypes = async (req, res) => {
  try {
    const typesData = req.body;
    const newTypes = await TypesBusiness.addTypes(typesData);
    successResponse(res, { message: 'Types added successfully', data: newTypes }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding types.', 500);
  }
};

const getTypesById = async (req, res) => {
  try {
    const { typesId } = req.params;
    const types = await TypesBusiness.getTypesById(typesId);
    successResponse(res, { message: 'Types fetched successfully', data: types }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the types', 500);
  }
};

const getAllTypes = async (req, res) => {
  try {
    const typess = await TypesBusiness.getAllTypes();
    successResponse(res, { message: 'List of typess fetched successfully', data: typess }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the typess', 500);
  }
};

const updateTypes = async (req, res) => {
  try {
    const { typesId } = req.params;
    const updateData = req.body;
    const updatedTypes = await TypesBusiness.updateTypes(typesId, updateData);
    successResponse(res, { message: 'Types updated successfully', data: updatedTypes }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the types', 500);
  }
};

const deleteTypes = async (req, res) => {
  try {
    const { typesId } = req.params;
    await TypesBusiness.deleteTypes(typesId);
    successResponse(res, { message: 'Types deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the types', 500);
  }
};

module.exports = {
  addTypes,
  getTypesById,
  getAllTypes,
  updateTypes,
  deleteTypes,
};
