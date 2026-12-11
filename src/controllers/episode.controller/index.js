const EpisodeBusiness = require('../../business.layer/episode.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const addEpisode = async (req, res) => {
  try {
    const episodeData = req.body;
    const newEpisode = await EpisodeBusiness.addEpisode(episodeData);
    successResponse(res, { message: 'Episode added successfully', data: newEpisode }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding the episode', 500);
  }
};

const getEpisodeById = async (req, res) => {
  try {
    const { episodeId } = req.params;
    const episode = await EpisodeBusiness.getEpisodeById(episodeId);
    successResponse(res, { message: 'Episode fetched successfully', data: episode }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the episode', 500);
  }
};

const getAllEpisodes = async (req, res) => {
  try {
    const episodes = await EpisodeBusiness.getAllEpisodes();
    successResponse(res, { message: 'List of episodes fetched successfully', data: episodes }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the episodes', 500);
  }
};

const updateEpisode = async (req, res) => {
  try {
    const { episodeId } = req.params;
    const updateData = req.body;
    const updatedEpisode = await EpisodeBusiness.updateEpisode(episodeId, updateData);
    successResponse(res, { message: 'Episode updated successfully', data: updatedEpisode }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the episode', 500);
  }
};

const deleteEpisode = async (req, res) => {
  try {
    const { episodeId } = req.params;
    await EpisodeBusiness.deleteEpisode(episodeId);
    successResponse(res, { message: 'Episode deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the episode', 500);
  }
};

module.exports = {
  addEpisode,
  getEpisodeById,
  getAllEpisodes,
  updateEpisode,
  deleteEpisode,
};
