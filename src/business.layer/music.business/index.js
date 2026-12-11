const musicDAL = require('../../dal/music.dal');

const viewMusicCatalog = async () => {
  return await musicDAL.viewMusicCatalog();
};

const addNewSong = async (songData) => {
  return await musicDAL.addNewSong(songData);
};

const editSongInformation = async (songId, updatedData) => {
  return await musicDAL.editSongInformation(songId, updatedData);
};

const deleteSong = async (songId) => {
  return await musicDAL.deleteSong(songId);
};

module.exports = {
  viewMusicCatalog,
  addNewSong,
  editSongInformation,
  deleteSong,
};
