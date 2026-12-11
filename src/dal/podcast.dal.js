const Podcast = require('../models/poadcast.model');

const addPodcast = async (podcastData) => {
  try {
    return await Podcast.create(podcastData);
  } catch (error) {
    throw error;
  }
};

const getPodcastById = async (podcastId) => {
  try {
    return await Podcast.findById(podcastId);
  } catch (error) {
    throw error;
  }
};

const getAllPodcasts = async () => {
  try {
    return await Podcast.find();
  } catch (error) {
    throw error;
  }
};

const updatePodcast = async (podcastId, updateData) => {
  try {
    return await Podcast.findByIdAndUpdate(podcastId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deletePodcast = async (podcastId) => {
  try {
    return await Podcast.findByIdAndDelete(podcastId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addPodcast,
  getPodcastById,
  getAllPodcasts,
  updatePodcast,
  deletePodcast,
};
