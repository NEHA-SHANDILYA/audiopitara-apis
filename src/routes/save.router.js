const express = require('express');
const router = express.Router();
const SaveController = require('../controllers/save.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', SaveController.addSave);
router.get('/:saveId', SaveController.getSaveById);
router.get('/', SaveController.getAllSaves);
router.put('/:saveId', SaveController.updateSave);
router.delete('/:saveId', SaveController.deleteSave);

module.exports = router;
