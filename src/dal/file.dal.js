const File = require('../models/File.model');

const uploadFileDal = async (filename, path, mimetype, size) => {
  const file = new File({ filename, path, mimetype, size });
  await file.save();
  return file;
};

const getAllFilesDal = async () => {
  return File.find();
};

const getFileByIdDal = async (id) => {
  return File.findById(id);
};

const updateFileDal = async (id, data) => {
  return File.findByIdAndUpdate(id, data, { new: true });
};

const deleteFileDal = async (id) => {
  return File.findByIdAndDelete(id);
};

module.exports = {
  uploadFileDal,
  getAllFilesDal,
  getFileByIdDal,
  updateFileDal,
  deleteFileDal,
};
