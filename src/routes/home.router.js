const express = require('express');
const router = express.Router();
const FeaturedStreamingController = require('../controllers/FeaturedStreaming.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.get('/newReleases', FeaturedStreamingController.newReleases);
// router.get('/ContinueListening', FeaturedStreamingController.ContinueListening);
router.get('/TrendingNow', FeaturedStreamingController.getAllShowsByHighListens);
router.get('/top10shows', FeaturedStreamingController.getAllShowsByHighListens);
router.get('/trendingShow', FeaturedStreamingController.getAllShowsByHighListens);

router.get('/Audiobooks', FeaturedStreamingController.Audiobooks);
router.get('/AudioDrama', FeaturedStreamingController.AudioDrama);
router.get('/ShortStories', FeaturedStreamingController.ShortStories);
router.get('/Poadcast', FeaturedStreamingController.Poadcast);
router.get('/Marathi', FeaturedStreamingController.Marathi);
router.get('/Gujarati', FeaturedStreamingController.Gujarati);
router.get('/Bhojpuri', FeaturedStreamingController.Bhojpuri);
router.get('/Bengali', FeaturedStreamingController.Bengali);
router.get('/Punjabi', FeaturedStreamingController.Punjabi);
router.post('/add-banner',FeaturedStreamingController.addBanner);
router.get('/banner-shows', FeaturedStreamingController.getBanner);
router.delete('/banner/:id', FeaturedStreamingController.deleteBanner);
router.post('/editBanner', FeaturedStreamingController.updateBanner);
router.get("/", FeaturedStreamingController.viewShows);


module.exports = router;