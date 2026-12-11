// business.js
const dal = require('../../dal/favEpisode.dal');

// Create a new favorite episode entry
const createFavEpisode = async (data) => {
  return await dal.createFavEpisode(data);
};

// Get a favorite episode by ID
const getFavEpisodeById = async (id) => {
  return await dal.getFavEpisodeById(id);
};

// Get favorite episodes by user_id
const getFavEpisodesByUserId = async (userId,limit, offset) => {
  return await dal.getFavEpisodesByUserId(userId,limit, offset);
};

// Delete a favorite episode by ID
const deleteFavEpisodeById = async (id) => {
  return await dal.deleteFavEpisodeById(id);
};

const checkFavEpisodesByUserId = async (userId,episodeId) => {
  return await dal.checkFavEpisodesByUserId(userId,episodeId);
};

const deleteFavEpisodeByUserIdAndEpisodeId = async (userId, episodeId) => {
  return await dal.deleteFavEpisodeByUserIdAndEpisodeId(userId, episodeId);
};



module.exports = {
  createFavEpisode,
  getFavEpisodeById,
  getFavEpisodesByUserId,
  deleteFavEpisodeById,
  checkFavEpisodesByUserId,
  deleteFavEpisodeByUserIdAndEpisodeId
};
