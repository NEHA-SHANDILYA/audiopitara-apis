const LikeDAL = require("../../dal/like.dal");

const addLike = async (likeData) => {
  try {
    return await LikeDAL.addLike(likeData);
  } catch (error) {
    throw error;
  }
};

const getLikeById = async (likeId) => {
  try {
    return await LikeDAL.getLikeById(likeId);
  } catch (error) {
    throw error;
  }
};

const getAllLikes = async () => {
  try {
    return await LikeDAL.getAllLikes();
  } catch (error) {
    throw error;
  }
};

const updateLike = async (likeId, updateData) => {
  try {
    return await LikeDAL.updateLike(likeId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteLike = async (likeId) => {
  try {
    return await LikeDAL.deleteLike(likeId);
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
