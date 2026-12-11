const express = require('express');
const router = express.Router();
const HomeShowController = require('../controllers/homeShow.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);


router.get('/:newApi/:user_id', HomeShowController.homeShowNew);
router.post('/', HomeShowController.addHomeShow);
router.get('/:homeShowId', HomeShowController.getHomeShowById);
router.get('/', HomeShowController.getAllHomeShow);
router.put('/:homeShowId', HomeShowController.updateHomeShow);
router.delete('/:homeShowId', HomeShowController.deleteHomeShow);



module.exports = router;
