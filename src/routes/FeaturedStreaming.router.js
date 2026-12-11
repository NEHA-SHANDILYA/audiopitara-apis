const express = require("express");
const router = express.Router();
const { checkDeviceToken } = require("../middlewares/tokenAuth.middlewares");
router.use(checkDeviceToken);
const FeaturedStreamingController = require("../controllers/FeaturedStreaming.controller");

router.get("/detail/:showId", FeaturedStreamingController.getonlyshows);
router.get("/episodes/:show_id", FeaturedStreamingController.showsEpisodes);
router.get("/single/episode/:ep_id", FeaturedStreamingController.singleEpisode);
router.get("/countShows", FeaturedStreamingController.viewShowByCount);
router.post("/", FeaturedStreamingController.addShow);
router.get("/dashboard", FeaturedStreamingController.getAllShowsdashboard);
router.get("/", FeaturedStreamingController.viewAllShows);
router.get("/show-details", FeaturedStreamingController.getAllShowDetails);
router.get("/show-publish", FeaturedStreamingController.allPublishedShows);
router.post(
  "/episode-publish/:id",
  FeaturedStreamingController.allEpisodePublish
);
router.post("/fetch-shows", FeaturedStreamingController.fetchImportShows);
router.get("/getCount", FeaturedStreamingController.viewByCount);
router.get("/limit/:start/:end", FeaturedStreamingController.getAlllimitShows);
router.get("/search/:name", FeaturedStreamingController.getDetailsByShowName);
router.get("/:id", FeaturedStreamingController.viewShowById);
router.get("/slug/:slug", FeaturedStreamingController.viewShowBySlug);
router.put("/:id", FeaturedStreamingController.editShow);
router.delete("/:id", FeaturedStreamingController.deleteShow);
router.delete(
  "/episode/:show_id/:episode_id",
  FeaturedStreamingController.deleteEpisode
);
router.post("/Count", FeaturedStreamingController.addShowCount);
router.post("/addCount", FeaturedStreamingController.addCount);
router.get(
  "/category/:categoryId",
  FeaturedStreamingController.getShowsByCategory
);
router.get(
  "/language/:languageId",
  FeaturedStreamingController.getShowsByLanguage
);
router.get(
  "/getEpisodesById/:episode_id",
  FeaturedStreamingController.getEpisodesById
);

router.get("/verify/v1/fetch-payload", FeaturedStreamingController.updateRssId);
router.get("/verify/verify-rss", FeaturedStreamingController.rssAvailability);

module.exports = router;
