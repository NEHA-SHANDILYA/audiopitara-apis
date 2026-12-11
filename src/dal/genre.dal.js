const Genre = require('../models/genre.model');

const addGenre = async (genreData) => {
  try {
    return await Genre.create(genreData);
  } catch (error) {
    throw error;
  }
};

const getGenreById = async (genreId) => {
  try {
    return await Genre.findById(genreId);
  } catch (error) {
    throw error;
  }
};

const getAllGenres = async () => {
  try {
    return await Genre.find();
  } catch (error) {
    throw error;
  }
};

const updateGenre = async (genreId, updateData) => {
  try {
    return await Genre.findByIdAndUpdate(genreId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteGenre = async (genreId) => {
  try {
    return await Genre.findByIdAndDelete(genreId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addGenre,
  getGenreById,
  getAllGenres,
  updateGenre,
  deleteGenre,
};
