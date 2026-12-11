const Media = require('../models/media.model');

const addMedia = async (mediaData) => {
  try {
    return await Media.create(mediaData);
  } catch (error) {
    throw error;
  }
};

const getMediaById = async (mediaId) => {
  try {
    return await Media.findById(mediaId);
  } catch (error) {
    throw error;
  }
};

const getAllMedias = async () => {
  try {
    return await Media.find();
  } catch (error) {
    throw error;
  }
};

const updateMedia = async (mediaId, updateData) => {
  try {
    return await Media.findByIdAndUpdate(mediaId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteMedia = async (mediaId) => {
  try {
    return await Media.findByIdAndDelete(mediaId);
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
