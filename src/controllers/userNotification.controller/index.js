const UserNotificationBusiness = require("../../business.layer/userNotification.business");
const userNotification = require("../../models/userNotification.model");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

const addUserNotification = async (req, res) => {
  try {
    const userNotificationData = req.body;
    const newNotification = await UserNotificationBusiness.addUserNotification(
      userNotificationData
    );
  //   res.json(newNotification);
  // } catch (error) {
  //   res.status(400).json({ error: error.message });
  // }
  successResponse(
    res,
    { message: " User Notification created successfully", data: newNotification },
    200
  );
} catch (error) {
  console.error(error);
  errorResponse(
    res,
    "An error occurred while creating the user notification",
    500
  );}
};


const getUserNotificationById = async (req, res) => {
  try {
    const { userNotificationId } = req.params;
    const notification = await UserNotificationBusiness.getUserNotificationById(
      userNotificationId
    );
    successResponse(
      res,
      { message: "Notification fetched successfully", data: notification },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while fetching the notification",
      500
    );
  }
};

const getAllUserNotification = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10000000; 
    const offset = parseInt(req.query.offset) || 0;
    const user_id = req.params.user_id
    const {total_count,notifications} =
      await UserNotificationBusiness.getAllUserNotification(user_id,limit, offset);
    //   const totalCount = await userNotification.countDocuments();
    const userNotifications = await userNotification.find({ user_id })
  
    successResponse(
      res,
      {
        message: "List of notifications fetched successfully",
        data: notifications,
        total_count: total_count
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while fetching the notifications",
      500
    );
  }
};

const deleteUserNotificationById = async (req, res) => {
  try {
    const { userNotificationId } = req.params;
    const notification =
      await UserNotificationBusiness.deleteUserNotificationById(
        userNotificationId
      );
    successResponse(res, { message: "Notification deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while deleting the notification",
      500
    );
  }
};
const updatUserNotification = async (req, res) => {
  try {
    const { user_notification_ids, is_read, is_checked } = req.body;

    if (!Array.isArray(user_notification_ids)) {
      return errorResponse(
        res,
        "User notification IDs must be provided as an array",
        400
      );
    }

    const updatedNotification =
      await UserNotificationBusiness.updatUserNotification(user_notification_ids, is_read, is_checked);

    successResponse(
      res,
      {
        message: `${updatedNotification.modifiedCount} User Notifications updated successfully`,
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while updating the notifications",
      500
    );
  }
};

const getisRead = async (req, res) => {
    try {
        const user_id = req.params.user_id
      const notifications =
        await UserNotificationBusiness.getisRead(user_id);
      successResponse(
        res,
        {
          message: "List of notifications fetched successfully",
          data: {total_count: notifications},
        },
        200
      );
    } catch (error) {
      console.error(error);
      errorResponse(
        res,
        "An error occurred while fetching the notifications",
        500
      );
    }
  };

module.exports = {
  addUserNotification,
  getUserNotificationById,
  getAllUserNotification,
  deleteUserNotificationById,
  updatUserNotification,
  getisRead
};
