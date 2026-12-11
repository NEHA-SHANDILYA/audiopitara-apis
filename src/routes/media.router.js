const express = require('express');
const router = express.Router();
const MediaController = require('../controllers/media.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', MediaController.addMedia);
router.get('/:mediaId', MediaController.getMediaById);
router.get('/', MediaController.getAllMedias);
router.put('/:mediaId', MediaController.updateMedia);
router.delete('/:mediaId', MediaController.deleteMedia);

module.exports = router;
