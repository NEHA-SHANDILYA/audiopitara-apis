const SearchDAL = require('../../dal/search.dal');

const addSearch = async (searchData) => {
  try {
    return await SearchDAL.addSearch(searchData);
  } catch (error) {
    throw error;
  }
};

const getSearchById = async (searchId) => {
  try {
    return await SearchDAL.getSearchById(searchId);
  } catch (error) {
    throw error;
  }
};

const getAllSearchs = async (keyword) => {
  try {
    return await SearchDAL.getAllSearchs(keyword);
  } catch (error) {
    throw error;
  }
};

const updateSearch = async (searchId, updateData) => {
  try {
    return await SearchDAL.updateSearch(searchId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteSearch = async (searchId) => {
  try {
    return await SearchDAL.deleteSearch(searchId);
  } catch (error) {
    throw error;
  }
};

// Add other business logic functions as needed

module.exports = {
  addSearch,
  getSearchById,
  getAllSearchs,
  updateSearch,
  deleteSearch,
};
