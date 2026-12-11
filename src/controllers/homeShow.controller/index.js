const HomeShowBusiness = require('../../business.layer/homeShow.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const addHomeShow = async (req, res) => {
  try {
    const homeShowData = req.body;
    const newHomeShow = await HomeShowBusiness.addHomeShow(homeShowData);
    successResponse(res, { message: 'HomeShow added successfully', data: newHomeShow }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding homeShow.', 500);
  }
};

const getHomeShowById = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    const homeShow = await HomeShowBusiness.getHomeShowById(homeShowId);
    successResponse(res, { message: 'HomeShow fetched successfully', data: homeShow }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the homeShow', 500);
  }
};

const getAllHomeShow = async (req, res) => {
  try {
    const homeShows = await HomeShowBusiness.getAllHomeShow();
    successResponse(res, { message: 'List of homeShows fetched successfully', data: homeShows }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the homeShows', 500);
  }
};

const updateHomeShow = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    const updateData = req.body;
    const updatedHomeShow = await HomeShowBusiness.updateHomeShow(homeShowId, updateData);
    successResponse(res, { message: 'HomeShow updated successfully', data: updatedHomeShow }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the homeShow', 500);
  }
};

const deleteHomeShow = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    await HomeShowBusiness.deleteHomeShow(homeShowId);
    successResponse(res, { message: 'HomeShow deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the homeShow', 500);
  }
};

// homw show new api
const homeShowNew = async (req, res) => {
  try {
    const { user_id } = req.params;
    const homeShows = await HomeShowBusiness.homeShowNew(user_id);

    if (!homeShows.success) {
      return res.status(404).json({
        status: false,
        statusCode: 404,
        result: {
          message: homeShows.message,
        },
      });
    }

    return res.status(200).json({
      status: true,
      statusCode: 200,
      result: {
        message: 'List of homeShows fetched successfully',
        data: homeShows.data,
      },
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: false,
      statusCode: 500,
      result: {
        message: 'An error occurred while fetching the homeShows',
      },
    });
  }
};


module.exports = {
  addHomeShow,
  getHomeShowById,
  getAllHomeShow,
  updateHomeShow,
  deleteHomeShow,
  homeShowNew
};
