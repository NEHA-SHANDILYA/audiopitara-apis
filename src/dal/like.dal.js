const Like = require('../models/like.model');

const addLike = async (likeData) => {
  try {
    return await Like.create(likeData);
    console.log(likeData);
  } catch (error) {
    throw error;
  }
};

const getLikeById = async (likeId) => {
  try {
    return await Like.findById(likeId);
  } catch (error) {
    throw error;
  }
};

const getAllLikes = async () => {
  try {
    return await Like.find();
  } catch (error) {
    throw error;
  }
};

const updateLike = async (likeId, updateData) => {
  try {
    return await Like.findByIdAndUpdate(likeId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteLike = async (likeId) => {
  try {
    return await Like.findByIdAndDelete(likeId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addLike,
  getLikeById,
  getAllLikes,
  updateLike,
  deleteLike,
};
