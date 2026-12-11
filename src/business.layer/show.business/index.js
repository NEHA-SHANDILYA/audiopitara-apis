const ShowDAL = require('../../dal/show.dal');

const addShow = async (showData) => {
  try {
    return await ShowDAL.addShow(showData);
  } catch (error) {
    throw error;
  }
};

const getShowById = async (showId) => {
  try {
    return await ShowDAL.getShowById(showId);
  } catch (error) {
    throw error;
  }
};

const getAllShows = async () => {
  try {
    return await ShowDAL.getAllShows();
  } catch (error) {
    throw error;
  }
};

const updateShow = async (showId, updateData) => {
  try {
    return await ShowDAL.updateShow(showId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteShow = async (showId) => {
  try {
    return await ShowDAL.deleteShow(showId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addShow,
  getShowById,
  getAllShows,
  updateShow,
  deleteShow,
};
