const MusicModel = require('../models/music.model');

const viewMusicCatalog = async () => {
  return await MusicModel.find();
};

const addNewSong = async (songData) => {
  return await MusicModel.create(songData);
};

const editSongInformation = async (songId, updatedData) => {
  return await MusicModel.findByIdAndUpdate(songId, updatedData, { new: true });
};

const deleteSong = async (songId) => {
  return await MusicModel.findByIdAndDelete(songId);
};

module.exports = {
  viewMusicCatalog,
  addNewSong,
  editSongInformation,
  deleteSong,
};
