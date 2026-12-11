const ShowBusiness = require('../../business.layer/show.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const addShow = async (req, res) => {
  try {
    const showData = req.body;
    const newShow = await ShowBusiness.addShow(showData);
    successResponse(res, { message: 'Show added successfully', data: newShow }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding the show', 500);
  }
};

const getShowById = async (req, res) => {
  try {
    const { showId } = req.params;
    console.log(req.params.showId)
    const show = await ShowBusiness.getShowById(showId);
    successResponse(res, { message: 'Show fetched successfully', data: show }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the show', 500);
  }
};

const getAllShows = async (req, res) => {
  try {
    const shows = await ShowBusiness.getAllShows();
    successResponse(res, { message: 'List of shows fetched successfully', data: shows }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the shows', 500);
  }
};

const updateShow = async (req, res) => {
  try {
    const { showId } = req.params;
    const updateData = req.body;
    const updatedShow = await ShowBusiness.updateShow(showId, updateData);
    successResponse(res, { message: 'Show updated successfully', data: updatedShow }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the show', 500);
  }
};

const deleteShow = async (req, res) => {
  try {
    const { showId } = req.params;
    await ShowBusiness.deleteShow(showId);
    successResponse(res, { message: 'Show deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the show', 500);
  }
};

module.exports = {
  addShow,
  getShowById,
  getAllShows,
  updateShow,
  deleteShow,
};
