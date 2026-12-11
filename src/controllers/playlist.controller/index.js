const PlaylistBusiness = require("../../business.layer/playlist.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const PlaylistDal = require("../../dal/playlist.dal");
const Playlist = require("../../models/playlist.model");
const addPlaylist = async (req, res) => {
  try {
    const playlistData = req.body;

    // Check if a playlist with the same playlist_name and user_id already exists
    const existingPlaylist = await Playlist.findOne({
      user_id: playlistData.user_id,
      playlist_name: playlistData.playlist_name,
    });

    if (existingPlaylist) {
      // Playlist already exists for this user
      return errorResponse(
        res,
        { message: "Playlist already present for this user" },
        200
      );
    }

    const newPlaylist = await PlaylistBusiness.addPlaylist(playlistData);
    successResponse(
      res,
      { message: "Playlist added successfully", data: newPlaylist },
      201
    );
  } catch (error) {
    // console.error(error);
    errorResponse(
      res,
      "Playlist you are tyring to add is already registered ",
      500
    );
  }
};

const getPlaylistById = async (req, res) => {
  try {
    const { playlistId } = req.params;
    let { limit, offset } = req.query;

    limit = limit ? parseInt(limit) : 10;
    offset = offset ? parseInt(offset) : 0;
    const playlist = await PlaylistBusiness.getPlaylistById(
      playlistId,
      limit,
      offset
    );
    successResponse(
      res,
      { message: "Playlist fetched successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "Playlist not found", 301);
  }
};

const getPlaylistByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    let { limit, offset } = req.query;

    limit = limit ? parseInt(limit) : 10;
    offset = offset ? parseInt(offset) : 0;
    const playlist = await PlaylistBusiness.getPlaylistByUser(
      user_id,
      limit,
      offset
    );
    successResponse(
      res,
      { message: "Playlist fetched successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

const getPlaylistByUserPlayId = async (req, res) => {
  try {
    const { user_id, playId } = req.params;
    let { limit, offset } = req.query;

    limit = limit ? parseInt(limit) : 10;
    offset = offset ? parseInt(offset) : 0;
    const playlist = await PlaylistBusiness.getPlaylistByUserPlayId(
      user_id,
      playId,
      limit,
      offset
    );
    successResponse(
      res,
      { message: "Playlist fetched successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

const getPlaylistByUserv2 = async (req, res) => {
  try {
    const { user_id } = req.params;
    const playlist = await PlaylistDal.getPlaylistByUserv2(user_id);
    successResponse(
      res,
      { message: "Playlist fetched successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

const getPlaylistByUsers2 = async (req, res) => {
  try {
    const { user_id } = req.params;
    const { limit, offset } = req.query;
    const { count, data } = await PlaylistDal.getPlaylistByUsers2(
      user_id,
      parseInt(limit),
      parseInt(offset)
    );
    successResponse(
      res,
      { message: "Playlist fetched successfully", total_count: count, data },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

const getPlaylistEpisode = async (req, res) => {
  try {
    const { user_id, playId } = req.params;
    const { limit, offset } = req.query;
    const { count, data } = await PlaylistDal.getPlaylistEpisode(
      user_id,
      playId,
      parseInt(limit),
      parseInt(offset)
    );
    successResponse(
      res,
      { message: "Playlist fetched successfully", count, data },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

const getAllPlaylists = async (req, res) => {
  try {
    const playlists = await PlaylistBusiness.getAllPlaylists();
    successResponse(
      res,
      { message: "List of playlists fetched successfully", data: playlists },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlists", 500);
  }
};

const updatePlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;
    const updateData = req.body;
    const updatedPlaylist = await PlaylistBusiness.updatePlaylist(
      playlistId,
      updateData
    );
    successResponse(
      res,
      { message: "Playlist updated successfully", data: updatedPlaylist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the playlist", 500);
  }
};

const deletePlaylist = async (req, res) => {
  try {
    const { playlistId } = req.params;
    await PlaylistBusiness.deletePlaylist(playlistId);
    successResponse(res, { message: "Playlist deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the playlist", 500);
  }
};

const updateEpisodes = async (req, res, next) => {
  const { playlistId } = req.params;
  const { playlist_episodes } = req.body; // Assuming you want to add one episode object

  try {
    // Find the playlist by its ID
    const playlist = await Playlist.findById(playlistId);

    if (!playlist) {
      return errorResponse(res, "Playlist not found", 404);
    }

    // Add the new episode object to the "playlist_episodes" array
    playlist.playlist_episodes.push(playlist_episodes);

    // Save the updated playlist object
    await playlist.save();

    successResponse(res, { message: "One episode added to the playlist" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "Something went wrong while updating the playlist", 500);
  }
};

// favourite playlist
const favouritePlaylist = async (req, res) => {
  try {
    const { user_id, show_id } = req.params;
    const playlist = await PlaylistDal.favouritePlaylist(user_id, show_id);
    successResponse(
      res,
      { message: "Playlist fetched successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the playlist", 301);
  }
};

// add episodes

const addEpisodes = async (req, res) => {
  const { playlist_id, user_id, episode_id } = req.body;

  if (!playlist_id || !user_id || !episode_id) {
    return res
      .status(400)
      .json({ error: "id, user_id, and episode_id are required" });
  }

  try {
    const playlist = await Playlist.findOne({ _id: playlist_id, user_id });

    if (!playlist) {
      return res.status(404).json({ error: "Playlist not found" });
    }

    // Check if episode_id already exists in the playlist
    const existingEpisode = playlist.playlist_episodes.find(
      episode => episode.episode_id === episode_id
    );

    if (existingEpisode) {
      return errorResponse(
        res,
        "Episode already exists in the playlist",
        500
      );
    }

    const newEpisode = { episode_id };

    playlist.playlist_episodes.push(newEpisode);

    await playlist.save();

    return successResponse(
      res,
      { message: "Episode added successfully", data: playlist },
      200
    );
  } catch (error) {
    console.error(error);
    return errorResponse(
      res,
      "An error occurred while adding episodes to the playlist",
      500
    );
  }
};



// delete episodes from playlist

 const deleteEpisodes = async (req, res) => {
  const { playlist_id, user_id, episode_id } = req.body;

  if (!playlist_id || !user_id || !episode_id) {
    return res.status(400).json({ error: 'id, user_id, and episode_id are required' });
  }

  try {
    // Find the playlist by id and user_id
    const playlist = await Playlist.findOne({ _id: playlist_id, user_id });

    if (!playlist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }

    // Remove the episode from the playlist_episodes array
    const initialLength = playlist.playlist_episodes.length;
    playlist.playlist_episodes = playlist.playlist_episodes.filter(
      episode => episode.episode_id !== episode_id
    );

    if (playlist.playlist_episodes.length === initialLength) {
      return res.status(404).json({ error: 'Episode not found in playlist' });
    }

    // Save the updated playlist
    await playlist.save();
    successResponse(
      res,
      { message: "Episode deleted successfully"},
      200
    );

  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the episode", 500);
    // res.status(500).json({ error: 'An error occurred while deleting the episode', details: error.message });
  }
};

const updatePlaylists = async(req,res) => {
  const {playlist_id} = req.params;
  const updateFields = req.body;
  if (!playlist_id) {
    return res.status(400).json({ error: 'playlistId is required' });
  }

  if (Object.keys(updateFields).length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  try {
   
    const updatedPlaylist = await Playlist.findByIdAndUpdate(
      playlist_id,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedPlaylist) {
      return res.status(404).json({ error: 'Playlist not found' });
    }
    const result ={
      playlist_name: updatedPlaylist?.playlist_name,
      playlist_slug: updatedPlaylist?.playlist_slug,
      playlist_image: updatedPlaylist?.playlist,
      playlist_username: updatedPlaylist?.playlist_username,
      user_id: updatedPlaylist?.user_id,
      show_id: updatedPlaylist?.show_id,
      artist_name: updatedPlaylist?.artist_name,
      artist_type: updatedPlaylist?.artist_type,
      is_favourite: updatedPlaylist?.is_favourite,
      created_on: updatedPlaylist?.created_on
    }
    successResponse(
      res,
      {message: 'Playlist updated successfully', data: result },
      200
    );
   
  } catch (error) {
    errorResponse(res, "An error occurred while updating the playlist", 500);
  }
}

module.exports = {
  addPlaylist,
  getPlaylistById,
  getAllPlaylists,
  updatePlaylist,
  deletePlaylist,
  getPlaylistByUser,
  updateEpisodes,
  getPlaylistByUserv2,
  favouritePlaylist,
  getPlaylistByUserPlayId,
  getPlaylistByUsers2,
  getPlaylistEpisode,
  addEpisodes,
  deleteEpisodes,
  updatePlaylists
};
