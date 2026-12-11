const ArtistDAL = require('../../dal/artist.dal');

const addArtist = async (artistData) => {
  try {
    return await ArtistDAL.addArtist(artistData);
  } catch (error) {
    throw error;
  }
};

const getArtistById = async (artistId) => {
  try {
    return await ArtistDAL.getArtistById(artistId);
  } catch (error) {
    throw error;
  }
};

const getAllArtists = async () => {
  try {
    return await ArtistDAL.getAllArtists();
  } catch (error) {
    throw error;
  }
};

const updateArtist = async (artistId, updateData) => {
  try {
    return await ArtistDAL.updateArtist(artistId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteArtist = async (artistId) => {
  try {
    return await ArtistDAL.deleteArtist(artistId);
  } catch (error) {
    throw error;
  }
};

// Add other business logic functions as needed

module.exports = {
  addArtist,
  getArtistById,
  getAllArtists,
  updateArtist,
  deleteArtist,
};
