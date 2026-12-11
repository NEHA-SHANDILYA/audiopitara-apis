const express = require('express');
const router = express.Router();
const ShowController = require('../controllers/Shows.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', ShowController.addShow);
router.get('/:showId', ShowController.getShowById);
router.get('/', ShowController.getAllShows);
router.put('/:showId', ShowController.updateShow);
router.delete('/:showId', ShowController.deleteShow);

module.exports = router;
