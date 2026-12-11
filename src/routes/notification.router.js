const express = require("express");
const router = express.Router();
const NotificationController = require("../controllers/notification.controller");
const { checkDeviceToken } = require("../middlewares/tokenAuth.middlewares");
router.use(checkDeviceToken);

router.post("/", NotificationController.addNotification);
router.get("/v2", NotificationController.getAllNotificationDetails);
router.get("/:notificationId", NotificationController.getNotificationById);
router.get("/", NotificationController.getAllNotifications);
router.post("/push/notify/subscribers", NotificationController.getAllNotifications);
router.post("/fcm/v1", NotificationController.sendPushNotifications);
router.post("/fcm/v1/subscribe", NotificationController.subscribeTopic);
router.put("/:notificationId", NotificationController.updateNotification);
router.delete("/:notificationId", NotificationController.deleteNotification);

module.exports = router;
