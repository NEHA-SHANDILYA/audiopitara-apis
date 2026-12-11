const SaveDAL = require("../../dal/save.dal");

const addSave = async (saveData) => {
  try {
    return await SaveDAL.addSave(saveData);
  } catch (error) {
    throw error;
  }
};

const getSaveById = async (saveId) => {
  try {
    return await SaveDAL.getSaveById(saveId);
  } catch (error) {
    throw error;
  }
};

const getAllSaves = async () => {
  try {
    return await SaveDAL.getAllSaves();
  } catch (error) {
    throw error;
  }
};

const updateSave = async (saveId, updateData) => {
  try {
    return await SaveDAL.updateSave(saveId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteSave = async (saveId) => {
  try {
    return await SaveDAL.deleteSave(saveId);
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
