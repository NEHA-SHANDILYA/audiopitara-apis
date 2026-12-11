const MediaBusiness = require('../../business.layer/media.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const addMedia = async (req, res) => {
  try {
    const mediaData = req.body;
    const newMedia = await MediaBusiness.addMedia(mediaData);
    successResponse(res, { message: 'Media added successfully', data: newMedia }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'Media with this name is already registered.', 500);
  }
};

const getMediaById = async (req, res) => {
  try {
    const { mediaId } = req.params;
    const media = await MediaBusiness.getMediaById(mediaId);
    successResponse(res, { message: 'Media fetched successfully', data: media }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the media', 500);
  }
};

const getAllMedias = async (req, res) => {
  try {
    const medias = await MediaBusiness.getAllMedias();
    successResponse(res, { message: 'List of medias fetched successfully', data: medias }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the medias', 500);
  }
};

const updateMedia = async (req, res) => {
  try {
    const { mediaId } = req.params;
    const updateData = req.body;
    const updatedMedia = await MediaBusiness.updateMedia(mediaId, updateData);
    successResponse(res, { message: 'Media updated successfully', data: updatedMedia }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the media', 500);
  }
};

const deleteMedia = async (req, res) => {
  try {
    const { mediaId } = req.params;
    await MediaBusiness.deleteMedia(mediaId);
    successResponse(res, { message: 'Media deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the media', 500);
  }
};

module.exports = {
  addMedia,
  getMediaById,
  getAllMedias,
  updateMedia,
  deleteMedia,
};
