const userNotification = require("../models/userNotification.model");
const Notification = require("../models/notification.model");
const FeaturedStreaming = require("../models/FeaturedStreaming.model");

const addUserNotification = async (userNotificationData) => {
  try {
    return await userNotification.create(userNotificationData);
  } catch (error) {
    throw error;
  }
};

const getUserNotificationById = async (userNotificationId) => {
  try {
    return await userNotification.findById(userNotificationId);
  } catch (error) {
    throw error;
  }
};

// const getAllUserNotification = async () => {
//     try {
//       return await userNotification.find();
//     } catch (error) {
//       throw error;
//     }
//   };

// const getAllUserNotification = async (user_id, limit, offset) => {
//     try {
//         const userNotifications = await userNotification.find({ user_id }).sort({ createdOn: -1 })
//             .limit(limit)
//             .skip(offset);

//         const notificationIds = userNotifications.map(
//             (item) => item.notification_id
//         );

//         const notifications = await Notification.find({
//             _id: { $in: notificationIds },
//         });

//         const notificationMap = new Map(
//             notifications.map((notification) => [
//                 notification._id.toString(),
//                 notification,
//             ])
//         );

//         const populatedUserNotifications = await Promise.all(
//             userNotifications.map(async (userNotification) => {
//                 const notification = notificationMap.get(
//                     userNotification.notification_id.toString()
//                 );

//                 let updatedUserNotification = {
//                     ...userNotification.toObject(),
//                     notification_title: notification?.notification_title,
//                     notification_image: notification?.notification_image,
//                     notification_message: notification?.notification_message,
//                     show_id: notification?.show_id,
//                     episode_id: notification?.episode_id,
//                 };

//                 if (notification?.episode_id) {
//                     const episodeDetails = await FeaturedStreaming.findOne({
//                         'episodes._id': notification?.episode_id
//                     }).select('episodes.$');
//                     if (episodeDetails && episodeDetails.episodes && episodeDetails?.episodes.length > 0) {
//                         updatedUserNotification.episode_details = episodeDetails?.episodes[0];
//                     }
//                 }

//                 return updatedUserNotification;
//             })
//         );

//         return populatedUserNotifications;
//     } catch (error) {
//         throw error;
//     }
// };

const getAllUserNotification = async (user_id, limit, offset) => {
  try {
    const userNotifications = await userNotification
      .find({ user_id })
      .sort({ createdOn: -1 });

    const notificationIds = userNotifications.map(
      (item) => item.notification_id
    );

    const notifications = await Notification.find({
      _id: { $in: notificationIds },
    });

    const notificationMap = new Map(
      notifications.map((notification) => [
        notification._id.toString(),
        notification,
      ])
    );

    const populatedUserNotifications = await Promise.all(
      userNotifications.map(async (userNotification) => {
        const notification = notificationMap.get(
          userNotification.notification_id.toString()
        );

        // Only process if there is a corresponding notification
        if (notification) {
          let updatedUserNotification = {
            ...userNotification.toObject(),
            notification_title: notification.notification_title,
            notification_image: notification.notification_image,
            notification_message: notification.notification_message,
            show_id: notification.show_id,
            episode_id: notification.episode_id,
          };

          if (notification.episode_id) {
            const episodeDetails = await FeaturedStreaming.findOne({
              "episodes._id": notification.episode_id,
            }).select("episodes.$");
            if (
              episodeDetails &&
              episodeDetails.episodes &&
              episodeDetails.episodes.length > 0
            ) {
              updatedUserNotification.episode_details =
                episodeDetails.episodes[0];
            }
          }

          return updatedUserNotification;
        } else {
          return null;
        }
      })
    );

    const filteredPopulatedUserNotifications =
      populatedUserNotifications.filter(
        (notification) => notification !== null
      );

    const paginatedUserNotifications = filteredPopulatedUserNotifications.slice(
      offset,
      offset + limit
    );

    return {
      notifications: paginatedUserNotifications,
      total_count: filteredPopulatedUserNotifications.length,
    };
  } catch (error) {
    throw error;
  }
};

const deleteUserNotificationById = async (userNotificationId) => {
  try {
    return await userNotification.findByIdAndDelete(userNotificationId);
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
    const updateQuery = {};

    if (typeof is_read !== "undefined") {
      updateQuery.is_read = is_read;
    }

    if (typeof is_checked !== "undefined") {
      updateQuery.is_checked = is_checked;
    }

    return await userNotification.updateMany(
      { _id: { $in: user_notification_ids } },
      { $set: updateQuery }
    );
  } catch (error) {
    throw error;
  }
};

// get is_read false count
// const getisRead = async (user_id) => {
//   try {
//     result = await userNotification.find({ is_read: false,user_id });
//       console.log(result);
//     total_count = result.length;
//     return total_count;
//   } catch (error) {
//     throw error;
//   }
// };

const getisRead = async (user_id) => {
  try {
    const unreadUserNotifications = await userNotification.find({
      user_id,
      is_read: false,
    });

    const unreadNotificationIds = unreadUserNotifications.map(
      (item) => item.notification_id
    );

    const total_count = await Notification.countDocuments({
      _id: { $in: unreadNotificationIds },
    });

    return total_count;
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
