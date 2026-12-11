const GenreDAL = require('../../dal/genre.dal');

const addGenre = async (genreData) => {
  try {
    return await GenreDAL.addGenre(genreData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('Genre with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getGenreById = async (genreId) => {
  try {
    return await GenreDAL.getGenreById(genreId);
  } catch (error) {
    throw error;
  }
};

const getAllGenres = async () => {
  try {
    return await GenreDAL.getAllGenres();
  } catch (error) {
    throw error;
  }
};

const updateGenre = async (genreId, updateData) => {
  try {
    return await GenreDAL.updateGenre(genreId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteGenre = async (genreId) => {
  try {
    return await GenreDAL.deleteGenre(genreId);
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
