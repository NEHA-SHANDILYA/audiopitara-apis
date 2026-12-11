const MediaDAL = require('../../dal/media.dal');

const addMedia = async (mediaData) => {
  try {
    return await MediaDAL.addMedia(mediaData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('Media with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getMediaById = async (mediaId) => {
  try {
    return await MediaDAL.getMediaById(mediaId);
  } catch (error) {
    throw error;
  }
};

const getAllMedias = async () => {
  try {
    return await MediaDAL.getAllMedias();
  } catch (error) {
    throw error;
  }
};

const updateMedia = async (mediaId, updateData) => {
  try {
    return await MediaDAL.updateMedia(mediaId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteMedia = async (mediaId) => {
  try {
    return await MediaDAL.deleteMedia(mediaId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addMedia,
  getMediaById,
  getAllMedias,
  updateMedia,
  deleteMedia,
};
