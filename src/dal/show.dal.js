const Show = require('../models/show.model');

const addShow = async (showData) => {
  try {
    const newShow = new Show(showData);
    return await newShow.save();
  } catch (error) {
    throw error;
  }
};

const getShowById = async (showId) => {
  try {
    return await Show.findById(showId);
  } catch (error) {
    throw error;
  }
};

const getAllShows = async () => {
  try {
    return await Show.find();
  } catch (error) {
    throw error;
  }
};

const updateShow = async (showId, updateData) => {
  try {
    return await Show.findByIdAndUpdate(showId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteShow = async (showId) => {
  try {
    return await Show.findByIdAndDelete(showId);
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
