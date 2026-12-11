const express = require('express');
const router = express.Router();
const PodcastController = require('../controllers/podcast.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', PodcastController.addPodcast);
router.get('/:podcastId', PodcastController.getPodcastById);
router.get('/', PodcastController.getAllPodcasts);
router.put('/:podcastId', PodcastController.updatePodcast);
router.delete('/:podcastId', PodcastController.deletePodcast);

module.exports = router;
