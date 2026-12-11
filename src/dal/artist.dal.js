const Artist = require('../models/artist.model');

const addArtist = async (artistData) => {
  try {
    const newArtist = new Artist(artistData);
    return await newArtist.save();
  } catch (error) {
    throw error;
  }
};

const getArtistById = async (artistId) => {
  try {
    return await Artist.findById(artistId);
  } catch (error) {
    throw error;
  }
};

const getAllArtists = async () => {
  try {
    return await Artist.find();
  } catch (error) {
    throw error;
  }
};

const updateArtist = async (artistId, updateData) => {
  try {
    return await Artist.findByIdAndUpdate(artistId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteArtist = async (artistId) => {
  try {
    return await Artist.findByIdAndDelete(artistId);
  } catch (error) {
    throw error;
  }
};

// Add other data access functions as needed

module.exports = {
  addArtist,
  getArtistById,
  getAllArtists,
  updateArtist,
  deleteArtist,
};
