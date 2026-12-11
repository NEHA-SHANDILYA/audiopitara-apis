const express = require('express');
const router = express.Router();
const UserNotificationController = require('../controllers/userNotification.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);


router.get('/:user_id', UserNotificationController.getAllUserNotification);
router.get('/unreadNotification/:user_id', UserNotificationController.getisRead);
router.post('/', UserNotificationController.addUserNotification);

router.get('/getbyNotificationId/:userNotificationId', UserNotificationController.getUserNotificationById);
router.delete('/:userNotificationId', UserNotificationController.deleteUserNotificationById);
router.put('/', UserNotificationController.updatUserNotification);





module.exports = router;

