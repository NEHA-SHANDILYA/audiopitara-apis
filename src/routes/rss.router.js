const express = require("express");
const router = express.Router();
const rssController = require("../controllers/rss.controller");

router.get("/:id", rssController.getRssByID);

router.put("/feed/:show", rssController.updateRss);

router.delete("/feed/:show", rssController.deleteRss);

router.put("/show/update-id/:show", rssController.updateShowID);

router.get("/feed/:show", rssController.fetchRss);

router.get("/q/json", rssController.fetchJSON);

module.exports = router;
