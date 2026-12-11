const EpisodeDAL = require('../../dal/episode.dal');

const addEpisode = async (episodeData) => {
  try {
    return await EpisodeDAL.addEpisode(episodeData);
  } catch (error) {
    throw error;
  }
};

const getEpisodeById = async (episodeId) => {
  try {
    return await EpisodeDAL.getEpisodeById(episodeId);
  } catch (error) {
    throw error;
  }
};

const getAllEpisodes = async () => {
  try {
    return await EpisodeDAL.getAllEpisodes();
  } catch (error) {
    throw error;
  }
};

const updateEpisode = async (episodeId, updateData) => {
  try {
    return await EpisodeDAL.updateEpisode(episodeId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteEpisode = async (episodeId) => {
  try {
    return await EpisodeDAL.deleteEpisode(episodeId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addEpisode,
  getEpisodeById,
  getAllEpisodes,
  updateEpisode,
  deleteEpisode,
};
