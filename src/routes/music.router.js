const express = require('express');
const musicController = require('../controllers/music.controller');
const router = express.Router();
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.get('/', musicController.viewMusicCatalog);
router.post('/', musicController.addNewSong);
router.put('/:id', musicController.editSongInformation);
router.delete('/:id', musicController.deleteSong);

module.exports = router;
