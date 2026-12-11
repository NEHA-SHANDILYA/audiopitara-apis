const NotificationDAL = require('../../dal/notification.dal');

const addNotification = async (notificationData) => {
  try {
    return await NotificationDAL.addNotification(notificationData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('Notification with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getNotificationById = async (notificationId) => {
  try {
    return await NotificationDAL.getNotificationById(notificationId);
  } catch (error) {
    throw error;
  }
};

const getAllNotifications = async () => {
  try {
    return await NotificationDAL.getAllNotifications();
  } catch (error) {
    throw error;
  }
};

// test
const getAllNotificationDetails = async (limit, offset) => {
  try {
    return await NotificationDAL.getAllNotificationDetails(limit, offset);
  } catch (error) {
    throw error;
  }
};

const updateNotification = async (notificationId, updateData) => {
  try {
    return await NotificationDAL.updateNotification(notificationId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteNotification = async (notificationId) => {
  try {
    return await NotificationDAL.deleteNotification(notificationId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addNotification,
  getNotificationById,
  getAllNotifications,
  updateNotification,
  deleteNotification,
  getAllNotificationDetails
};
