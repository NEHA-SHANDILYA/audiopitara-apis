const PlaylistDAL = require('../../dal/playlist.dal');

const addPlaylist = async (playlistData) => {
  try {
    return await PlaylistDAL.addPlaylist(playlistData);
  } catch (error) {
    throw error;
  }
};

const getPlaylistById = async (playlistId, limit, offset) => {
  try {
    return await PlaylistDAL.getPlaylistById(playlistId, limit, offset);
  } catch (error) {
    throw error;
  }
};
const getPlaylistByUser = async (user_id, limit, offset) => {
  try {
    return await PlaylistDAL.getPlaylistByUser(user_id, limit, offset);
  } catch (error) {
    throw error;
  }
};


const getPlaylistByUserPlayId = async (user_id,playId, limit, offset) => {
  try {
    return await PlaylistDAL.getPlaylistByUserPlayId(user_id,playId, limit, offset);
  } catch (error) {
    throw error;
  }
};

const getAllPlaylists = async () => {
  try {
    return await PlaylistDAL.getAllPlaylists();
  } catch (error) {
    throw error;
  }
};

const updatePlaylist = async (playlistId, updateData) => {
  try {
    return await PlaylistDAL.updatePlaylist(playlistId, updateData);
  } catch (error) {
    throw error;
  }
};

const deletePlaylist = async (playlistId) => {
  try {
    return await PlaylistDAL.deletePlaylist(playlistId);
  } catch (error) {
    throw error;
  }
};

// favourite playlist
const favouritePlaylist = async (user_id,show_id) => {
  try {
    return await PlaylistDAL.favouritePlaylist(user_id,show_id);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addPlaylist,
  getPlaylistById,
  getAllPlaylists,
  updatePlaylist,
  deletePlaylist,
  getPlaylistByUser,
  favouritePlaylist,
  getPlaylistByUserPlayId
};
