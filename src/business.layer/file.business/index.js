const { uploadFileDal, getAllFilesDal, getFileByIdDal, updateFileDal, deleteFileDal } = require('../../dal/file.dal');

const uploadFile = async (filename, path, mimetype, size) => {
  return uploadFileDal(filename, path, mimetype, size);
};

const getAllFiles = async () => {
  return getAllFilesDal();
};

const getFileById = async (id) => {
  return getFileByIdDal(id);
};

const updateFile = async (id, data) => {
  return updateFileDal(id, data);
};

const deleteFile = async (id) => {
  return deleteFileDal(id);
};

module.exports = {
  uploadFile,
  getAllFiles,
  getFileById,
  updateFile,
  deleteFile,
};
