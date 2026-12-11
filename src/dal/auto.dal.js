const Auto = require('../models/auto.model');

const addAuto = async (autoData) => {
  try {
    return await Auto.create(autoData);
  } catch (error) {
    throw error;
  }
};

const getAutoById = async (autoId) => {
  try {
    return await Auto.findById(autoId);
  } catch (error) {
    throw error;
  }
};

const getAllAutos = async () => {
  try {
    return await Auto.find();
  } catch (error) {
    throw error;
  }
};

const updateAuto = async (autoId, updateData) => {
  try {
    return await Auto.findByIdAndUpdate(autoId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteAuto = async (autoId) => {
  try {
    return await Auto.findByIdAndDelete(autoId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addAuto,
  getAutoById,
  getAllAutos,
  updateAuto,
  deleteAuto,
};
