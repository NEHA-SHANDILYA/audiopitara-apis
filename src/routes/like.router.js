const express = require('express');
const router = express.Router();
const LikeController = require('../controllers/like.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', LikeController.addLike);
router.get('/:likeId', LikeController.getLikeById);
router.get('/', LikeController.getAllLikes);
router.put('/:likeId', LikeController.updateLike);
router.delete('/:likeId', LikeController.deleteLike);

module.exports = router;
