const express = require('express');
const adminController = require('../controllers/admin.controller');
const router = express.Router();
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

// Routes for admin
router.post('/login', adminController.login);
router.post('/addCategory', adminController.addCategory);
router.get('/getCategories', adminController.getCategories);

module.exports = router;
