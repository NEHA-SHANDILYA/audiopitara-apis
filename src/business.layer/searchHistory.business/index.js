const SearchHistoryDAL = require("../../dal/searchHistory.dal");

const addSearchHistory = async (searchHistoryData) => {
  try {
    return await SearchHistoryDAL.addSearchHistory(searchHistoryData);
  } catch (error) {
    throw error;
  }
};

const getSearchHistoryById = async (req,res,searchHistoryId) => {
  try {
    return await SearchHistoryDAL.getSearchHistoryById(req,res,searchHistoryId);
  } catch (error) {
    throw error;
  }
};

const getAllSearchHistorys = async () => {
  try {
    return await SearchHistoryDAL.getAllSearchHistorys();
  } catch (error) {
    throw error;
  }
};

const updateSearchHistory = async (searchHistoryId, updateData) => {
  try {
    return await SearchHistoryDAL.updateSearchHistory(searchHistoryId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteSearchHistory = async (searchHistoryId) => {
  try {
    return await SearchHistoryDAL.deleteSearchHistory(searchHistoryId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addSearchHistory,
  getSearchHistoryById,
  getAllSearchHistorys,
  updateSearchHistory,
  deleteSearchHistory,
};
