const ListenBusiness = require('../../business.layer/listen.business');
const SaveBusiness = require('../../business.layer/save.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const ListenDAL = require("../../dal/listen.dal");
const Listen = require('../../models/listen.model');
const axios = require('axios');


const sendGlobalListen = async (registrationIds, listenPayload) => {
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
      ...listenPayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Listen Sent Successfully');
    } else {
      throw new Error(`Failed to send Listen`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

const addListen = async (req, res) => {
  try {
    const listenData = req.body;

    // Calculate total_listen_count and total_duration from the episodes in listenData
    let totalListenCount = 0;
    let totalDuration = 0;

    // Fetch existing listen data if available
    const existingListen = await Listen.findOne({ user_id: listenData.user_id });

    if (existingListen) {
      // Include existing episodes' data
      for (const existingEpisode of existingListen.episode) {
        totalListenCount += existingEpisode.episode_listen_count;
        totalDuration += existingEpisode.episode_duration;
      }
    }

    // Iterate through new episodes in listenData
    for (const newEpisode of listenData.episode) {
      totalListenCount += newEpisode.episode_listen_count;
      totalDuration += newEpisode.episode_duration;
    }

    if (existingListen) {
      // Iterate through each episode in listenData
      for (const newEpisode of listenData.episode) {
        // Check if the episode_id already exists in existingListen
        const existingEpisodeIndex = existingListen.episode.findIndex(ep => ep.episode_id === newEpisode.episode_id);
        if (existingEpisodeIndex !== -1) {
          // If episode_id exists, update its values
          existingListen.episode[existingEpisodeIndex].episode_listen_count += newEpisode.episode_listen_count;
          existingListen.episode[existingEpisodeIndex].episode_duration += newEpisode.episode_duration;
          existingListen.episode[existingEpisodeIndex].progress = newEpisode.progress;
          existingListen.episode[existingEpisodeIndex].timestamp = newEpisode.timestamp;
          existingListen.episode[existingEpisodeIndex].is_complete = newEpisode.is_complete;

        } else {
          // If episode_id doesn't exist, add it as a new episode
          existingListen.episode.push(newEpisode);
        }
      }

      // Update total_listen_count and total_duration
      existingListen.total_listen_count = totalListenCount;
      existingListen.total_duration = totalDuration;

      await existingListen.save();
      successResponse(res, { message: 'Listen updated successfully', data: existingListen }, 200);
    } else {
      // If user_id doesn't exist, add a new listen entry
      const newListen = await ListenBusiness.addListen(listenData);
      successResponse(res, { message: 'Listen added successfully', data: newListen }, 200);
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while creating or updating the listen', 500);
  }
};









const getListenById = async (req, res) => {
  try {
    const {listenId } = req.params;
    const listen = await ListenBusiness.getListenById(listenId);
    successResponse(res, { message: 'Listen fetched successfully', data: listen }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the listen', 500);
  }
};

const getListenByUserId = async (req, res) => {
  try {
    const {listenId } = req.params;
    const limit = parseInt(req.query.limit) || 10; // Default limit to 10 if not provided
    const offset = parseInt(req.query.offset) || 0;
    const listen = await ListenBusiness.getListenByUserId(listenId, limit, offset);
    successResponse(res, { message: 'Listen fetched successfully', data: listen }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the listen', 500);
  }
};



const getListenByUserIdv2 = async (req, res) => {
  try {
    const {listenId } = req.params;
    // let { limit, offset } = req.query;
    const limit = parseInt(req.query.limit) || 1000; 
    const offset = parseInt(req.query.offset) || 0; 
    const listen = await ListenDAL.getListenByUserIdv2(listenId,limit, offset);
    successResponse(res, { message: 'Listen fetched successfully', data: listen[0] }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the listen', 500);
  }
};

const getListenByUserIdv3 = async (req, res) => {
  try {
    const { listenId } = req.params;
    const limit = parseInt(req.query.limit) || 1000;
    const offset = parseInt(req.query.offset) || 0;
    const listen = await ListenDAL.getListenByUserIdv3(listenId, limit, offset);
  // console.log("listen",listen)
    const responseData = {
      message: 'Listen fetched successfully',
      data: listen[0]
    };

    responseData.total_count = listen[0]?.tc;

    successResponse(res, responseData, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the listen', 500);
  }
};



const getAllListens = async (req, res) => {
  try {
    const Listens = await ListenBusiness.getAllListens();
    // console.log("Listens",Listens)
    successResponse(res, { message: 'List of Listens fetched successfully', data: Listens }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the Listens', 500);
  }
};

const updateListen = async (req, res) => {
  try {
    const { listenId } = req.params;
    const updateData = req.body;
     await ListenBusiness.updateListen(listenId, updateData);
    successResponse(res, { message: 'Listen updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the listen', 500);
  }
};

const deleteListen = async (req, res) => {
  try {
    const { listenId } = req.params;
    await ListenBusiness.deleteListen(listenId);
    successResponse(res, { message: 'Listen deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Listen', 500);
  }
};

const deleteEpisodeById = async (req, res) => {
  try {
    const { listenId, episodeId } = req.params;
    await ListenDAL.deleteEpisodeById(listenId, episodeId);
    successResponse(res, { message: 'Listen deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Listen', 500);
  }
};

module.exports = {
  addListen,
  getListenById,
  getAllListens,
  updateListen,
  deleteListen,
  getListenByUserId,
  deleteEpisodeById,
  getListenByUserIdv2,

  getListenByUserIdv3
};
