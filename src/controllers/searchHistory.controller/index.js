const SearchHistoryBusiness = require('../../business.layer/searchHistory.business');
const SearchHistoryDal = require('../../dal/searchHistory.dal');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const axios = require('axios');
const SearchHistory = require('../../models/searchHistory.model');


const sendGlobalSearchHistory = async (registrationIds, searchHistoryPayload) => {
  try {
    const fcmServerKey = 'AAAAPWUdc18:APA91bE_vQatZRFPdB69Ar7EV2M78nxZllsEMQc0lTitrxXZRTUxoU6xpEJ3fPDIGC3qfSuUC897CbqZg4yzD7dXYzc09yleU2pL6T4YQ9pcJX9jrT4JtHiSJa2WjxiiPFphQwNzFUQH';
    const fcmEndpoint = 'https://fcm.googleapis.com/fcm/send';

    const axiosConfig = {
      headers: {
        'Authorization': `Bearer ${fcmServerKey}`,
        'Content-Type': 'application/json'
      }
    };

    const payload = {
      registration_ids: registrationIds,
      ...searchHistoryPayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('SearchHistory Sent Successfully');
    } else {
      throw new Error(`Failed to send SearchHistory`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

// const addSearchHistory = async (req, res) => {
//   try {
//     const searchHistoryData = req.body;
//     const newSearchHistory= await SearchHistoryBusiness.addSearchHistory(searchHistoryData);

//     successResponse(res, { message: 'SearchHistory added successfully', data: newSearchHistory }, 200);
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, 'An error occurred while creating the searchHistory', 500);
//   }
// };

const addSearchHistory = async (req, res) => {
  try {
    const searchHistoryData = req.body;
    const { user_id, show_id, episode_id } = searchHistoryData;
   
    if (!episode_id) {
      const existingRecord = await SearchHistory.findOne({ user_id, show_id });
      if (existingRecord) {
         return errorResponse(res, "Search history with this show_id already exists.", 200);
      }
    } else {
      const existingRecord = await SearchHistory.findOne({ user_id, show_id, episode_id });
      if (existingRecord) {
         return errorResponse(res, "Search history with this show_id and episode_id combination already exists.", 200);
      }
    }

    const newSearchHistory = await SearchHistoryBusiness.addSearchHistory(searchHistoryData);
    return successResponse(res, { message: 'SearchHistory added successfully', data: newSearchHistory }, 200);

  } catch (error) {
    console.error(error);
    return errorResponse(res, 'An error occurred while creating the searchHistory', 500);
  }
};




const getSearchHistoryById = async (req, res) => {
  try {
    const {searchHistoryId } = req.params;
    const searchHistory = await SearchHistoryBusiness.getSearchHistoryById(searchHistoryId);
    successResponse(res, { message: 'SearchHistory fetched successfully', data: searchHistory }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the searchHistory', 500);
  }
};
const getSearchHistoryByUserId = async (req, res) => {
    try {
      const {UserId } = req.params;
      // console.log(UserId)
      const searchHistory = await SearchHistoryDal.getSearchHistoryByUserId(UserId);
      successResponse(res, { message: 'SearchHistory fetched successfully', data: searchHistory }, 200);
    } catch (error) {
      console.error(error);
      errorResponse(res, 'An error occurred while fetching the searchHistory', 500);
    }
  };

  const SearchHistoryByUserIdV2 = async (req, res) => {
    try {
      const {UserId } = req.params;
      // console.log(UserId)
      const limit = parseInt(req.query.limit) || 10; 
      const offset = parseInt(req.query.offset) || 0;
      const totalCount = await SearchHistory.countDocuments({ user_id: UserId });
      const searchHistory = await SearchHistoryDal.SearchHistoryByUserIdV2(UserId,limit,offset);
      successResponse(res, { message: 'SearchHistory fetched successfully',total_count:totalCount, data: searchHistory }, 200);
    } catch (error) {
      console.error(error);
      errorResponse(res, 'An error occurred while fetching the searchHistory', 500);
    }
  };


const getAllSearchHistorys = async (req, res) => {
  try {
    const SearchHistorys = await SearchHistoryBusiness.getAllSearchHistorys();
    successResponse(res, { message: 'List of SearchHistorys fetched successfully', data: SearchHistorys }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the SearchHistorys', 500);
  }
};

const updateSearchHistory = async (req, res) => {
  try {
    const { searchHistoryId } = req.params;
    const updateData = req.body;
     await SearchHistoryBusiness.updateSearchHistory(searchHistoryId, updateData);
    successResponse(res, { message: 'SearchHistory updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the searchHistory', 500);
  }
};

const deleteSearchHistory = async (req, res) => {
  try {
    const { searchHistoryId } = req.params;
    await SearchHistoryBusiness.deleteSearchHistory(searchHistoryId);
    successResponse(res, { message: 'SearchHistory deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the SearchHistory', 500);
  }
};

const deleteSearchmanyHistory = async (req, res) => {
  try {
    const { searchHistoryId } = req.params;
    await SearchHistoryDal.deletemanySearchHistory(searchHistoryId);
    successResponse(res, { message: 'SearchHistory deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the SearchHistory', 500);
  }
};

// search show
const searchByShows = async (req, res) => {
  try {
    const { user_id } = req.params;
    const limit = parseInt(req.query.limit) || 1000; 
    const offset = parseInt(req.query.offset) || 0;
    const { total_count, data } = await SearchHistoryDal.searchByShow(user_id,limit,offset);
  
   return successResponse(
      res,
      { message: "Show fetched successfully",  total_count, data },
      200
    );
  } catch (error) {
    console.error(error);
   return errorResponse(res, "An error occurred while fetching the search", 500);
  }
};

const searchByEpisodes = async (req, res) => {
  try {
    const { user_id } = req.params;
    const limit = parseInt(req.query.limit) || 1000; 
    const offset = parseInt(req.query.offset) || 0;
    const { total_count, data } = await SearchHistoryDal.searchByEpisode(user_id,limit,offset);
   
   return successResponse(
      res,
      { message: "Episode fetched successfully", total_count, data },
      200
    );
  } catch (error) {
    console.error(error);
   return errorResponse(res, "An error occurred while fetching the search", 500);
  }
};

module.exports = {
  addSearchHistory,
  getSearchHistoryById,
  getAllSearchHistorys,
  updateSearchHistory,
  deleteSearchHistory,
  getSearchHistoryByUserId,
  deleteSearchmanyHistory,
  SearchHistoryByUserIdV2,
  searchByShows,
  searchByEpisodes
};
