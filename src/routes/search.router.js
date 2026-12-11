const express = require('express');
const router = express.Router();
const SearchController = require('../controllers/search.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);



router.get('/Shows', SearchController.searchShowByName);
router.get('/Episodes', SearchController.getSearchEpisode);
router.post('/', SearchController.addSearch);




module.exports = router;
