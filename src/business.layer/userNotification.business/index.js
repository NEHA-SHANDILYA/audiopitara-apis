const UserNotificationDAL = require("../../dal/userNotification.dal");

const addUserNotification = async (userNotificationData) => {
  try {
    if (!Array.isArray(userNotificationData.user_id)) {
      throw new Error("user_id must be an array");
    }
    const promises = userNotificationData.user_id.map(async (userId) => {
      const data = { ...userNotificationData, user_id: userId };
      return await UserNotificationDAL.addUserNotification(data);
    });

    return await Promise.all(promises);
  } catch (error) {
    throw error;
  }
};

const getUserNotificationById = async (userNotificationId) => {
  try {
    return await UserNotificationDAL.getUserNotificationById(
      userNotificationId
    );
  } catch (error) {
    throw error;
  }
};

const getAllUserNotification = async (user_id, limit, offset) => {
  try {
    return await UserNotificationDAL.getAllUserNotification(
      user_id,
      limit,
      offset
    );
  } catch (error) {
    throw error;
  }
};

const deleteUserNotificationById = async (userNotificationId) => {
  try {
    return await UserNotificationDAL.deleteUserNotificationById(
      userNotificationId
    );
  } catch (error) {
    throw error;
  }
};

const updatUserNotification = async (
  user_notification_ids,
  is_read,
  is_checked
) => {
  try {
    return await UserNotificationDAL.updatUserNotification(
      user_notification_ids,
      is_read,
      is_checked
    );
  } catch (error) {
    throw error;
  }
};

const getisRead = async (user_id) => {
  try {
    return await UserNotificationDAL.getisRead(user_id);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addUserNotification,
  getUserNotificationById,
  getAllUserNotification,
  deleteUserNotificationById,
  updatUserNotification,
  getisRead,
};
