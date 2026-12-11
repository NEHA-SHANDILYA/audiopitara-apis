const Episode = require('../models/episode.model');

const addEpisode = async (episodeData) => {
  try {
    const newEpisode = new Episode(episodeData);
    return await newEpisode.save();
  } catch (error) {
    throw error;
  }
};

const getEpisodeById = async (episodeId) => {
  try {
    return await Episode.findById(episodeId);
  } catch (error) {
    throw error;
  }
};

const getAllEpisodes = async () => {
  try {
    return await Episode.find();
  } catch (error) {
    throw error;
  }
};

const updateEpisode = async (episodeId, updateData) => {
  try {
    return await Episode.findByIdAndUpdate(episodeId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteEpisode = async (episodeId) => {
  try {
    return await Episode.findByIdAndDelete(episodeId);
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
