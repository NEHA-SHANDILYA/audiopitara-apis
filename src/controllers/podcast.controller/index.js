const PodcastBusiness = require('../../business.layer/podcast.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const Podcast = require('../../models/poadcast.model');
const axios = require('axios');

const podcast = async (email, username) => {
  try {
    const response = await axios.post('http://localhost:8000/api/otp/podcast', {
      email,
      username
    });

    if (response.status === 200) {
      console.log('Notification sent successfully');
    } else {
      throw new Error(`Failed to send Notification: ${response.data.message}`);
    }
  } catch (error) {
    console.log(error)
    console.error('An error occurred:', error.message);
  }
};

const addPodcast = async (req, res) => {
  try {
    const { email, podcast_name, primary_contact } = req.body;
    
    // Check if the email already exists
    const existingPodcast = await Podcast.findOne({ email });
    if (existingPodcast) {
      return errorResponse(res, 'Email already exists', 400);
    }

    const existingNumber = await Podcast.findOne({ primary_contact });
    if (existingNumber) {
      return errorResponse(res, 'Contact already exists', 400);
    }

    const podcastData = req.body;
    const newPodcast = await PodcastBusiness.addPodcast(podcastData);
    const username = podcast_name;
    await podcast(username, email);
    successResponse(res, { message: 'Podcast added successfully', data: newPodcast }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding podcast.', 500);
  }
};


const getPodcastById = async (req, res) => {
  try {
    const { podcastId } = req.params;
    const podcast = await PodcastBusiness.getPodcastById(podcastId);
    successResponse(res, { message: 'Podcast fetched successfully', data: podcast }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the podcast', 500);
  }
};

const getAllPodcasts = async (req, res) => {
  try {
    const podcasts = await PodcastBusiness.getAllPodcasts();
    successResponse(res, { message: 'List of podcasts fetched successfully', data: podcasts }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the podcasts', 500);
  }
};

const updatePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;
    const updateData = req.body;
    
    // If geners_interested is provided as a single object, convert it to an array
    if (updateData.geners_interested && !Array.isArray(updateData.geners_interested)) {
      updateData.geners_interested = [updateData.geners_interested];
    }

    // If geners_interested already exists, merge the new genres with the existing ones
    const existingPodcast = await PodcastBusiness.getPodcastById(podcastId);
    if (existingPodcast && existingPodcast.geners_interested) {
      updateData.geners_interested = [
        ...existingPodcast.geners_interested,
        ...updateData.geners_interested.filter(genre => !existingPodcast.geners_interested.includes(genre))
      ];
    }

    const updatedPodcast = await PodcastBusiness.updatePodcast(podcastId, updateData);
    successResponse(res, { message: 'Podcast updated successfully', data: updatedPodcast }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the podcast', 500);
  }
};
const deletePodcast = async (req, res) => {
  try {
    const { podcastId } = req.params;
    await PodcastBusiness.deletePodcast(podcastId);
    successResponse(res, { message: 'Podcast deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the podcast', 500);
  }
};

module.exports = {
  addPodcast,
  getPodcastById,
  getAllPodcasts,
  updatePodcast,
  deletePodcast,
};
