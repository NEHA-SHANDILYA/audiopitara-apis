// dal.js
const favEpisode = require("../models/favEpisode.model");
const FeaturedStreaming = require("../models/FeaturedStreaming.model");

// Create a new favorite episode entry
const createFavEpisode = async (data) => {
  try {
    const newFavEpisode = new favEpisode(data);
    return await newFavEpisode.save();
  } catch (error) {
    throw new Error("Error creating favorite episode: " + error.message);
  }
};

// Get a favorite episode by ID
const getFavEpisodeById = async (id) => {
  try {
    return await favEpisode.findById(id);
  } catch (error) {
    throw new Error("Error fetching favorite episode by ID: " + error.message);
  }
};

// Get favorite episodes by user_id
// const getFavEpisodesByUserId = async (userId) => {
//   try {
//     return await favEpisode.find({ user_id: userId }).select('episode_id');;
//   } catch (error) {
//     throw new Error('Error fetching favorite episodes by user ID: ' + error.message);
//   }
// };

const getFavEpisodesByUserId = async (userId,limit, offset) => {
  try {
    const favEpisodes = await favEpisode
      .find({ user_id: userId })
      .select("episode_id").limit(limit)
      .skip(offset);

    const episodeIds = favEpisodes.map((fav) => fav.episode_id);

    const episodes = await FeaturedStreaming.find(
      { "episodes._id": { $in: episodeIds } },
      { "episodes.$": 1 }
    );

    return episodes.map((stream) => stream.episodes).flat();
  } catch (error) {
    throw new Error(
      "Error fetching favorite episodes by user ID: " + error.message
    );
  }
};

// Delete a favorite episode by ID
const deleteFavEpisodeById = async (id) => {
  try {
    return await favEpisode.findByIdAndDelete(id);
  } catch (error) {
    throw new Error("Error deleting favorite episode by ID: " + error.message);
  }
}

  // check favourite episode

  const checkFavEpisodesByUserId = async (userId,episodeId) => {
  try {
    return await favEpisode.find({ user_id: userId,episode_id: episodeId });
  } catch (error) {
    throw new Error('Error fetching favorite episodes by user ID: ' + error.message);
  }
};

const deleteFavEpisodeByUserIdAndEpisodeId = async (userId, episodeId) => {
  try {
    return await favEpisode.findOneAndDelete({ user_id: userId, episode_id: episodeId });
  } catch (error) {
    throw new Error("Error deleting favorite episode by user_id and episode_id: " + error.message);
  }
}



module.exports = {
  createFavEpisode,
  getFavEpisodeById,
  getFavEpisodesByUserId,
  deleteFavEpisodeById,
  checkFavEpisodesByUserId,
  deleteFavEpisodeByUserIdAndEpisodeId
};
