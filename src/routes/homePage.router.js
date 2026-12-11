const express = require("express");
const router = express.Router();
const HomePageController = require("../controllers/homePage.controller");
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.get("/v2", HomePageController.getAllHomePagination);
router.post("/", HomePageController.addHomePage);
router.get("/:homeShowId", HomePageController.getHomePageById);
router.get("/v2/:homeShowId/", HomePageController.getHomePagelimitById);
router.get("/", HomePageController.getAllHomePage);
router.post("/order/edit-homepage", HomePageController.editBannerHome);
router.get("/limit/:start/:end", HomePageController.getAllHomePageLimit);


router.put("/:homeShowId", HomePageController.updateHomePage);
router.post("/order", HomePageController.updateHomePageOrder);
router.delete("/:homeShowId", HomePageController.deleteHomePage);

module.exports = router;
