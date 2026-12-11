const NotificationBusiness = require("../../business.layer/notification.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const Notification = require("../../models/notification.model");
const axios = require("axios");
const {
  addUserNotification,
} = require("../../business.layer/userNotification.business");
const admin = require("firebase-admin");
const serviceAccount = require("../../../utils/google/service/audio-pitara-app-firebase-adminsdk-6rrdx-be5d383e5e.json");
const cheerio = require("cheerio");
const htmlParser = require("../../../utils/helper/htmlParser");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const messaging = admin.messaging();

const BATCH_SIZE = 500;

const SUB_BATCH_SIZE = 1000;

const sendBatchMessages = async (batchTokens, payload) => {
  const batchPromises = batchTokens.map((token) => {
    return messaging.send({ ...payload, token });
  });

  try {
    const results = await Promise.all(batchPromises);
    return { success: true, results };
  } catch (error) {
    console.error("Error sending batch:", error);
    return { success: false, error };
  }
};

const processBatches = async (tokens, payload, type) => {
  let result;
  const batchType =
    type?.toLowerCase() === "send" ? BATCH_SIZE : SUB_BATCH_SIZE;

  for (let i = 0; i < tokens.length; i += batchType) {
    const batch = tokens.slice(i, i + batchType);
    console.log("Processing batch:", batch.length);

    try {
      // let result;
      switch (type?.toLowerCase()) {
        case "send":
          result = await sendBatchMessages(batch, payload);
          break;
        case "sub":
          result = await tokenSubscription(batch);
          break;
        case "unsub":
          result = await tokenUnsubscription(batch);
          break;
        default:
          throw new Error(`Unsupported type: ${type}`);
      }
      // result.push(result);
    } catch (error) {
      console.error(`Error processing batch (${type}):`, error);
      result = { status: false, message: `Error processing batch (${type})` };
    }
  }

  return result;
};

const notifySubscribers = async (payload) => {
  return messaging?.send({ ...payload, topic: "episodes" });
};

const tokenSubscription = async (tokens) => {
  try {
    const response = await messaging.subscribeToTopic(tokens, "episodes");
    console.log("Successfully subscribed to topic:", response);
    return { status: true, message: "Successfully subscribed to topic" };
  } catch (error) {
    console.error("Error subscribing to topic:", error);
    return { status: false, message: "Error subscribing to topic" };
  }
};

const tokenUnsubscription = async (tokens) => {
  try {
    const response = await messaging.unsubscribeFromTopic(tokens, "episodes");
    console.log("Successfully unsubscribed to topic:", response);
    return { status: true, message: "Successfully unsubscribed to topic" };
  } catch (error) {
    console.error("Error unsubscribing to topic:", error);
    return { status: false, message: "Error unsubscribing to topic" };
  }
};

const subscribeTopic = async (req, res) => {
  const { tokens, type } = req.body;

  if (!tokens) {
    return res.status(400).json({ error: "Tokens are required" });
  }

  const refinedTokens = tokens?.filter((item) => item?.includes(":APA91"));
  try {
    const results = await processBatches(refinedTokens, {}, type);
    res.status(200).json(results);
  } catch (error) {
    console.log("err", error.message);
    res.status(500).json({ error: "Failed to subscribe" });
  }
};

const sendPushNotifications = async (req, res) => {
  const { tokens, payload, type, ...rest } = req.body;

  if (!tokens || !payload) {
    return res.status(400).json({ error: "Tokens and payload are required" });
  }

  try {
    let results;
    if (type?.toLowerCase() === "topic") {
      results = await notifySubscribers(payload);
    } else {
      try {
        const parsedDescription = htmlParser(payload?.notification?.body);
        const updatedPayload = {
          notification: {
            ...payload?.notification,
            body: parsedDescription,
          },
        };
        results = await processBatches(tokens, updatedPayload, "send");
        const notificationPayload = {
          notification_title: updatedPayload?.notification?.title,
          notification_image: updatedPayload?.notification?.image,
          notification_message:
            updatedPayload?.notification?.body
              ?.replace(/<[\/\\]?[^>]*>/g, "")
              ?.split("")
              ?.splice(0, 140)
              ?.join("") + "...",
          show_id: rest?.show_id || "",
          episode_id: rest?.episode_id || "",
        };
        if (results?.success) {
          const newNotification = await NotificationBusiness.addNotification(
            notificationPayload
          );
          const { _id } = newNotification;
          const userNotificationPayload = {
            user_id: rest?.user_ids || [],
            notification_id: _id,
            is_read: false,
            is_clicked: false,
          };
          const result = await addUserNotification(userNotificationPayload);
        } else {
          results = { status: false, message: "Error sending notification" };
        }
      } catch (error) {
        console.error("Error sending messages:", error);
        results = { status: false, message: "Error sending messages" };
      }
    }
    res
      .status(200)
      .json({ status: true, message: "Notification sent successfully!" });
  } catch (error) {
    console.log("err", error.message);
    res.status(500).json({ error: "Failed to send notification" });
  }
};

const sendGlobalNotification = async (registrationIds, notificationPayload) => {
  try {
    const fcmServerKey =
      "AAAAPWUdc18:APA91bE_vQatZRFPdB69Ar7EV2M78nxZllsEMQc0lTitrxXZRTUxoU6xpEJ3fPDIGC3qfSuUC897CbqZg4yzD7dXYzc09yleU2pL6T4YQ9pcJX9jrT4JtHiSJa2WjxiiPFphQwNzFUQH";
    const fcmEndpoint = "https://fcm.googleapis.com/fcm/send";

    const axiosConfig = {
      headers: {
        Authorization: `Bearer ${fcmServerKey}`,
        "Content-Type": "application/json",
      },
    };

    const payload = {
      registration_ids: registrationIds,
      ...notificationPayload,
    };

    const response = await axios.post(fcmEndpoint, payload, axiosConfig);

    if (response.status === 200) {
      console.log("Notification Sent Successfully");
    } else {
      throw new Error(`Failed to send Notification`);
    }
  } catch (error) {
    console.error("An error occurred:", error.message);
  }
};

const addNotification = async (req, res) => {
  try {
    const notificationData = req.body;
    const { user_id } = notificationData;
    const newNotification = await NotificationBusiness.addNotification(
      notificationData
    );
    const { _id } = newNotification;
    const payload = {
      user_id,
      notification_id: _id,
      is_read: false,
      is_clicked: false,
    };
    const result = await addUserNotification(payload);
    console.log(result);
    const registrationIds = notificationData.device_token;
    // console.log(registrationIds);
    const notificationPayload = {
      notification: {
        title: notificationData.notification_title,
        body: notificationData.notification_message,
        mutable_content: true,
        sound: "Tri-tone",
        image: notificationData.notification_image,
      },
      data: {
        url: notificationData.notification_image,
        dl: "",
      },
    };

    sendGlobalNotification(registrationIds, notificationPayload);
    if (result?.length > 0) {
      successResponse(
        res,
        { message: "Notification added successfully", data: newNotification },
        200
      );
    } else {
      errorResponse(res, "Failed to add user notification", 400);
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "Notification Failed to sent", 500);
  }
};

const getNotificationById = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const notification = await NotificationBusiness.getNotificationById(
      notificationId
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

const getAllNotifications = async (req, res) => {
  try {
    const notifications = await NotificationBusiness.getAllNotifications();
    successResponse(
      res,
      {
        message: "List of notifications fetched successfully",
        data: notifications,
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

// test
const getAllNotificationDetails = async (req, res) => {
  try {
    let { limit, offset } = req.query;
    const totalCount = await Notification.countDocuments();
    // console.log("totalCount",totalCount)
    const notifications = await NotificationBusiness.getAllNotificationDetails(
      limit,
      offset
    );
    successResponse(
      res,
      {
        message: "List of notifications fetched successfully",
        data: notifications,
        total_count: totalCount,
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
const updateNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    const updateData = req.body;
    const updatedNotification = await NotificationBusiness.updateNotification(
      notificationId,
      updateData
    );
    const registrationIds = updateData.device_token;
    // console.log(registrationIds);
    const notificationPayload = {
      notification: {
        title: updateData.notification_title,
        body: updateData.notification_message,
        mutable_content: true,
        sound: "Tri-tone",
      },
      data: {
        url: updateData.notification_message,
        dl: "",
      },
    };

    sendGlobalNotification(registrationIds, notificationPayload);
    successResponse(
      res,
      {
        message: "Notification updated successfully",
        data: updatedNotification,
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while updating the notification",
      500
    );
  }
};

const deleteNotification = async (req, res) => {
  try {
    const { notificationId } = req.params;
    await NotificationBusiness.deleteNotification(notificationId);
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

module.exports = {
  addNotification,
  getNotificationById,
  getAllNotifications,
  subscribeTopic,
  sendPushNotifications,
  updateNotification,
  deleteNotification,
  getAllNotificationDetails,
};
