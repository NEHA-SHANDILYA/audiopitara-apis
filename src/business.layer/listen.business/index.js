const ListenDAL = require("../../dal/listen.dal");

const addListen = async (listenData) => {
  try {
    return await ListenDAL.addListen(listenData);
  } catch (error) {
    throw error;
  }
};

const getListenById = async (listenId) => {
  try {
    return await ListenDAL.getListenById(listenId);
  } catch (error) {
    throw error;
  }
};

const getListenByUserId = async (listenId, limit, offset) => {
  try {
    return await ListenDAL.getListenByUserId(listenId, limit, offset);
  } catch (error) {
    throw error;
  }
};



const getAllListens = async () => {
  try {
    return await ListenDAL.getAllListens();
  } catch (error) {
    throw error;
  }
};

const updateListen = async (listenId, updateData) => {
  try {
    return await ListenDAL.updateListen(listenId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteListen = async (listenId) => {
  try {
    return await ListenDAL.deleteListen(listenId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addListen,
  getListenById,
  getAllListens,
  updateListen,
  deleteListen,
  getListenByUserId
};
