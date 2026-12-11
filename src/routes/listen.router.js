const express = require('express');
const router = express.Router();
const ListenController = require('../controllers/listen.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', ListenController.addListen);
router.get('/:listenId', ListenController.getListenById);
router.get('/user/:listenId', ListenController.getListenByUserIdv2);
router.get('/v3/user/:listenId', ListenController.getListenByUserIdv3);


router.get('/v2/user/:listenId', ListenController.getListenByUserId);
router.get('/', ListenController.getAllListens);
router.put('/:listenId', ListenController.updateListen);
router.delete('/:listenId', ListenController.deleteListen);
router.delete('/episodes/:listenId/:episodeId', ListenController.deleteEpisodeById);

module.exports = router;
