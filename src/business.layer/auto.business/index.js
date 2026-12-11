const AutoDAL = require('../../dal/auto.dal');

const addAuto = async (autoData) => {
  try {
    return await AutoDAL.addAuto(autoData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('Auto with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getAutoById = async (autoId) => {
  try {
    return await AutoDAL.getAutoById(autoId);
  } catch (error) {
    throw error;
  }
};

const getAllAutos = async () => {
  try {
    return await AutoDAL.getAllAutos();
  } catch (error) {
    throw error;
  }
};

const updateAuto = async (autoId, updateData) => {
  try {
    return await AutoDAL.updateAuto(autoId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteAuto = async (autoId) => {
  try {
    return await AutoDAL.deleteAuto(autoId);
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
