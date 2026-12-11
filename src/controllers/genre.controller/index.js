const GenreBusiness = require('../../business.layer/genre.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');
const Genre = require('../../models/genre.model');
const addGenre = async (req, res) => {
  try {
    const genreData = req.body;
    const genre_name = req.body.genre_name;
    const duplicateGnr = await Genre.findOne({ genre_name });
    if (duplicateGnr) {
      return errorResponse(res, 'Genre name already exists', 200);
    }
    const newGenre = await GenreBusiness.addGenre(genreData);
    successResponse(res, { message: 'Genre added successfully', data: newGenre }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding genre.', 500);
  }
};

const getGenreById = async (req, res) => {
  try {
    const { genreId } = req.params;
    const genre = await GenreBusiness.getGenreById(genreId);
    successResponse(res, { message: 'Genre fetched successfully', data: genre }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the genre', 500);
  }
};

const getAllGenres = async (req, res) => {
  try {
    const genres = await GenreBusiness.getAllGenres();
    successResponse(res, { message: 'List of genres fetched successfully', data: genres }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the genres', 500);
  }
};

const updateGenre = async (req, res) => {
  try {
    const { genreId } = req.params;
    const updateData = req.body;
    const updatedGenre = await GenreBusiness.updateGenre(genreId, updateData);
    successResponse(res, { message: 'Genre updated successfully', data: updatedGenre }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the genre', 500);
  }
};

const deleteGenre = async (req, res) => {
  try {
    const { genreId } = req.params;
    await GenreBusiness.deleteGenre(genreId);
    successResponse(res, { message: 'Genre deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the genre', 500);
  }
};

module.exports = {
  addGenre,
  getGenreById,
  getAllGenres,
  updateGenre,
  deleteGenre,
};
