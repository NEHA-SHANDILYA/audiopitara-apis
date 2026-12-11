const Save = require('../models/save.model');

const addSave = async (saveData) => {
  try {
    return await Save.create(saveData);
    console.log(saveData);
  } catch (error) {
    throw error;
  }
};

const getSaveById = async (saveId) => {
  try {
    return await Save.findById(saveId);
  } catch (error) {
    throw error;
  }
};

const getAllSaves = async () => {
  try {
    return await Save.find();
  } catch (error) {
    throw error;
  }
};

const updateSave = async (saveId, updateData) => {
  try {
    return await Save.findByIdAndUpdate(saveId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteSave = async (saveId) => {
  try {
    return await Save.findByIdAndDelete(saveId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addSave,
  getSaveById,
  getAllSaves,
  updateSave,
  deleteSave,
};
