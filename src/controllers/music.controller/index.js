const musicBusiness = require('../../business.layer/music.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const viewMusicCatalog = async (req, res) => {
  try {
    const musicCatalog = await musicBusiness.viewMusicCatalog();

    successResponse(res, { message: 'List Of Songs Fetched' , data : musicCatalog},    200);
  } catch (err) {
    errorResponse(res, 'An error occurred while Fetching songs', 500);
  }
};

const addNewSong = async (req, res) => {
  try {
    const newSong = await musicBusiness.addNewSong(req.body);
    successResponse(res, { message: 'Song Added to the list' , data : newSong},    200);
  } catch (err) {
    errorResponse(res, 'An error occurred while Adding song', 500);
  }
};

const editSongInformation = async (req, res) => {
  try {
    const updatedSong = await musicBusiness.editSongInformation(req.params.id, req.body);
    successResponse(res, { message: 'Song Updated Successfully' , data : updatedSong},    200);
  } catch (err) {
    errorResponse(res, 'An error occurred while editing song', 500);
  }
};

const deleteSong = async (req, res) => {
  try {
    await musicBusiness.deleteSong(req.params.id);
    successResponse(res, { message: 'Song deleted successfully' },    200);
  } catch (err) {
    errorResponse(res, 'An error occurred while deleting song', 500);
  }
};

module.exports = {
  viewMusicCatalog,
  addNewSong,
  editSongInformation,
  deleteSong,
};
