const PodcastDAL = require('../../dal/podcast.dal');

const addPodcast = async (podcastData) => {
  try {
    return await PodcastDAL.addPodcast(podcastData);
  } catch (error) {
    // Custom error handling can be added here
    throw error;
  }
};

const getPodcastById = async (podcastId) => {
  try {
    return await PodcastDAL.getPodcastById(podcastId);
  } catch (error) {
    throw error;
  }
};

const getAllPodcasts = async () => {
  try {
    return await PodcastDAL.getAllPodcasts();
  } catch (error) {
    throw error;
  }
};

const updatePodcast = async (podcastId, updateData) => {
  try {
    return await PodcastDAL.updatePodcast(podcastId, updateData);
  } catch (error) {
    throw error;
  }
};

const deletePodcast = async (podcastId) => {
  try {
    return await PodcastDAL.deletePodcast(podcastId);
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
