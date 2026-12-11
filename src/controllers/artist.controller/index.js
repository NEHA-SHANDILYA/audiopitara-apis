const ArtistBusiness = require('../../business.layer/artist.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const Artist = require('../../models/artist.model');

const addArtist = async (req, res) => {
  try {
    const artistData = req.body;
    
    const artist_name = req.body.artist_name;
    const duplicateArtist = await Artist.findOne({ artist_name });
    if (duplicateArtist) {
      return errorResponse(res, 'Artist name already exists', 200);
    }
    const newArtist = await ArtistBusiness.addArtist(artistData);
    successResponse(res, { message: 'Artist added successfully', data: newArtist }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding the artist', 500);
  }
};

const getArtistById = async (req, res) => {
  try {
    const { artistId } = req.params;
    const artist = await ArtistBusiness.getArtistById(artistId);
    successResponse(res, { message: 'Artist fetched successfully', data: artist }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the artist', 500);
  }
};

const getAllArtists = async (req, res) => {
  try {
    const artists = await ArtistBusiness.getAllArtists();
    successResponse(res, { message: 'List of artists fetched successfully', data: artists }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the artists', 500);
  }
};

const updateArtist = async (req, res) => {
  try {
    const { artistId } = req.params;
    const updateData = req.body;
    const { artist_name } = req.body; 
    const duplicateArtist = await Artist.findOne({ artist_name });
    if (duplicateArtist && duplicateArtist._id != artistId) {
      return errorResponse(res, 'Artist name already exists', 400); 
    }
    const updatedArtist = await ArtistBusiness.updateArtist(artistId, updateData);
    successResponse(res, { message: 'Artist updated successfully', data: updatedArtist }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the artist', 500);
  }
};


const deleteArtist = async (req, res) => {
  try {
    const { artistId } = req.params;
    await ArtistBusiness.deleteArtist(artistId);
    successResponse(res, { message: 'Artist deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the artist', 500);
  }
};

// Add other controller functions as needed

module.exports = {
  addArtist,
  getArtistById,
  getAllArtists,
  updateArtist,
  deleteArtist,
};
