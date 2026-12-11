const AutoBusiness = require('../../business.layer/auto.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const addAuto = async (req, res) => {
  try {
    const autoData = req.body;
    const newAuto = await AutoBusiness.addAuto(autoData);
    successResponse(res, { message: 'Auto added successfully', data: newAuto }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'Auto with this name is already registered.', 500);
  }
};

const getAutoById = async (req, res) => {
  try {
    const { autoId } = req.params;
    const auto = await AutoBusiness.getAutoById(autoId);
    successResponse(res, { message: 'Auto fetched successfully', data: auto }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the auto', 500);
  }
};

const getAllAutos = async (req, res) => {
  try {
    const autos = await AutoBusiness.getAllAutos();
    successResponse(res, { message: 'List of autos fetched successfully', data: autos }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the autos', 500);
  }
};

const updateAuto = async (req, res) => {
  try {
    const { autoId } = req.params;
    const updateData = req.body;
    const updatedAuto = await AutoBusiness.updateAuto(autoId, updateData);
    successResponse(res, { message: 'Auto updated successfully', data: updatedAuto }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the auto', 500);
  }
};

const deleteAuto = async (req, res) => {
  try {
    const { autoId } = req.params;
    await AutoBusiness.deleteAuto(autoId);
    successResponse(res, { message: 'Auto deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the auto', 500);
  }
};

module.exports = {
  addAuto,
  getAutoById,
  getAllAutos,
  updateAuto,
  deleteAuto,
};
