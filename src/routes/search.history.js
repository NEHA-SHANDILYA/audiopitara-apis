const express = require('express');
const router = express.Router();
const SearchHistoryController = require('../controllers/searchHistory.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);


router.get('/v2/user/:UserId', SearchHistoryController.SearchHistoryByUserIdV2);
router.post('/', SearchHistoryController.addSearchHistory);
router.get('/:searchHistoryId', SearchHistoryController.getSearchHistoryById);
router.get('/', SearchHistoryController.getAllSearchHistorys);
router.get('/user/:UserId', SearchHistoryController.getSearchHistoryByUserId);
router.put('/:searchHistoryId', SearchHistoryController.updateSearchHistory);
router.delete('/:searchHistoryId', SearchHistoryController.deleteSearchHistory);
router.delete('/user/:searchHistoryId', SearchHistoryController.deleteSearchmanyHistory);
router.get('/Show/:user_id', SearchHistoryController.searchByShows);
router.get('/Episode/:user_id', SearchHistoryController.searchByEpisodes);


module.exports = router;
