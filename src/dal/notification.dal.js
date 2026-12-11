const Notification = require('../models/notification.model');
const FeaturedStreaming = require("../models/FeaturedStreaming.model");

const addNotification = async (notificationData) => {
  try {
    return await Notification.create(notificationData);
    console.log(notificationData);
  } catch (error) {
    throw error;
  }
};

const getNotificationById = async (notificationId) => {
  try {
    return await Notification.findById(notificationId);
  } catch (error) {
    throw error;
  }
};

const getAllNotifications = async () => {
  try {
    const notifications = await Notification.find().sort({ createdOn: -1 });

    // Add 5 hours and 30 minutes to the 'createdOn' timestamp in each notification
    const updatedNotifications = notifications.map(notification => {
      const createdOnDate = new Date(notification.createdOn);
      
      // Add 5 hours and 30 minutes
      createdOnDate.setHours(createdOnDate.getHours() + 5);
      createdOnDate.setMinutes(createdOnDate.getMinutes() + 30);

      // Convert back to ISO string format
      const updatedCreatedOn = createdOnDate.toISOString();

      // Add the updated 'createdOn' to the notification object
      return {
        ...notification.toObject(),
        updatedCreatedOn
      };
    });

    return updatedNotifications;
  } catch (error) {
    throw error;
  }
};


// test

// const getAllNotificationDetails = async (limit, offset) => {
//   try {
//     const notifications = await Notification.find()
//       .sort({ createdOn: -1 })
//       .skip(offset)
//       .limit(limit);

//     // Map notifications and fetch episode details for each episode_id
//     const updatedNotifications = await Promise.all(notifications.map(async notification => {
//       const createdOnDate = new Date(notification.createdOn);
//       createdOnDate.setHours(createdOnDate.getHours() + 5);
//       createdOnDate.setMinutes(createdOnDate.getMinutes() + 30);
//       const updatedCreatedOn = createdOnDate.toISOString();

//       // Fetch episode details if episode_id is provided
//       if (notification.episode_id) {
//         const episodeDetails = await FeaturedStreaming.findOne({
//           'episodes._id': notification.episode_id
//         }).select('episodes.$');

//         if (episodeDetails && episodeDetails.episodes && episodeDetails.episodes.length > 0) {
//           return {
//             ...notification.toObject(),
//             updatedCreatedOn,
//             episode_details: episodeDetails.episodes[0]
//           };
//         }
//       }

//       return {
//         ...notification.toObject(),
//         updatedCreatedOn,
//         episode_details: null
//       };
//     }));

//     return updatedNotifications;
//   } catch (error) {
//     throw error;
//   }
// };

const getAllNotificationDetails = async (limit, offset) => {
  try {
    const notifications = await Notification.find()
      .sort({ createdOn: -1 })
      .skip(offset)
      .limit(limit);

    // Map notifications and fetch episode details for each episode_id
    const updatedNotifications = await Promise.all(notifications.map(async notification => {
      const createdOnDate = new Date(notification.createdOn);
      createdOnDate.setHours(createdOnDate.getHours() + 5);
      createdOnDate.setMinutes(createdOnDate.getMinutes() + 30);
      const updatedCreatedOn = createdOnDate.toISOString();
const showName = await FeaturedStreaming.findOne({
  '_id': notification.show_id
}).select('show_name')
// console.log("showName",showName.show_name)

      // Fetch episode details if episode_id is provided
      if (notification.episode_id) {
        const episodeDetails = await FeaturedStreaming.findOne({
          'episodes._id': notification.episode_id
        }).select('episodes.$');

        if (episodeDetails && episodeDetails.episodes && episodeDetails.episodes.length > 0) {
          return {
            ...notification.toObject(),
            updatedCreatedOn,
            show_name: showName.show_name,
            episode_details: episodeDetails.episodes[0]
          };
        }
      }

      return {
        ...notification.toObject(),
        updatedCreatedOn,
        show_name: showName?.show_name,
        episode_details: null
      };
    }));

    return updatedNotifications;
  } catch (error) {
    throw error;
  }
};




const updateNotification = async (notificationId, updateData) => {
  try {
    return await Notification.findByIdAndUpdate(notificationId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteNotification = async (notificationId) => {
  try {
    return await Notification.findByIdAndDelete(notificationId);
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
