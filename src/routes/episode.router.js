const express = require('express');
const router = express.Router();
const EpisodeController = require('../controllers/episode.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', EpisodeController.addEpisode);
router.get('/:episodeId', EpisodeController.getEpisodeById);
router.get('/', EpisodeController.getAllEpisodes);
router.put('/:episodeId', EpisodeController.updateEpisode);
router.delete('/:episodeId', EpisodeController.deleteEpisode);

module.exports = router;
