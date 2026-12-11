const Types = require('../models/types.model.js');

const addTypes = async (typesData) => {
  try {
    return await Types.create(typesData);
  } catch (error) {
    throw error;
  }
};

const getTypesById = async (typesId) => {
  try {
    return await Types.findById(typesId);
  } catch (error) {
    throw error;
  }
};

const getAllTypes = async () => {
  try {
    return await Types.find();
  } catch (error) {
    throw error;
  }
};

const updateTypes = async (typesId, updateData) => {
  try {
    return await Types.findByIdAndUpdate(typesId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteTypes = async (typesId) => {
  try {
    return await Types.findByIdAndDelete(typesId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addTypes,
  getTypesById,
  getAllTypes,
  updateTypes,
  deleteTypes,
};
