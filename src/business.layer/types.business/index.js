const TypesDAL = require('../../dal/types.dal');

const addTypes = async (typesData) => {
  try {
    return await TypesDAL.addTypes(typesData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('Types with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getTypesById = async (typesId) => {
  try {
    return await TypesDAL.getTypesById(typesId);
  } catch (error) {
    throw error;
  }
};

const getAllTypes = async () => {
  try {
    return await TypesDAL.getAllTypes();
  } catch (error) {
    throw error;
  }
};

const updateTypes = async (typesId, updateData) => {
  try {
    return await TypesDAL.updateTypes(typesId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteTypes = async (typesId) => {
  try {
    return await TypesDAL.deleteTypes(typesId);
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
