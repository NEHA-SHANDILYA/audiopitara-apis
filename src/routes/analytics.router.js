const express = require("express");
const analyticsController = require("../controllers/analytics.controlller");
const router = express.Router();
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

// Routes for admin
router.post("/get-events", analyticsController.getAllEvents);

module.exports = router;
