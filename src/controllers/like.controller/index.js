const LikeBusiness = require('../../business.layer/like.business');
const SaveBusiness = require('../../business.layer/save.business');
const Like = require('../../models/like.model') 
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const axios = require('axios');


const sendGlobalLike = async (registrationIds, likePayload) => {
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
      ...likePayload
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log('Like Sent Successfully');
    } else {
      throw new Error(`Failed to send Like`);
    }
  } catch (error) {
    console.error('An error occurred:', error.message);
  }
};

const addLike = async (req, res) => {
    try {
      const likeData = req.body;
      const likeId = req.body.user_id;
      const user_id = req.body.user_id;
      console.log(likeId);
      const review_id = req.body.review_id;
  
      const likeExist = await Like.findOne({ review_id, user_id });
  
      if (likeExist) {
        console.log('like_data', likeExist);
  
        if (likeExist.user_id === likeId) {
          likeExist.is_liked = likeData.is_liked;
          await likeExist.save(); // Corrected this line
          return successResponse(res, { message: 'Like updated successfully', data: likeExist }, 200);
        }
      }
  
      const newLike = await LikeBusiness.addLike(likeData);
      successResponse(res, { message: 'Like added successfully', data: newLike }, 200);
    } catch (error) {
      console.error(error);
      errorResponse(res, 'An error occurred while creating the like', 500);
    }
  };
  

const getLikeById = async (req, res) => {
  try {
    const {likeId } = req.params;
    const like = await LikeBusiness.getLikeById(likeId);
    successResponse(res, { message: 'Like fetched successfully', data: like }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the like', 500);
  }
};

const getAllLikes = async (req, res) => {
  try {
    const Likes = await LikeBusiness.getAllLikes();
    successResponse(res, { message: 'List of Likes fetched successfully', data: Likes }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the Likes', 500);
  }
};

const updateLike = async (req, res) => {
  try {
    const { likeId } = req.params;
    const updateData = req.body;
     await LikeBusiness.updateLike(likeId, updateData);
    successResponse(res, { message: 'Like updated successfully', data: updateData }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the like', 500);
  }
};

const deleteLike = async (req, res) => {
  try {
    const { likeId } = req.params;
    await LikeBusiness.deleteLike(likeId);
    successResponse(res, { message: 'Like deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the Like', 500);
  }
};

module.exports = {
  addLike,
  getLikeById,
  getAllLikes,
  updateLike,
  deleteLike,
};
