const express = require('express');
const router = express.Router();
const AutoController = require('../controllers/auto.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', AutoController.addAuto);
router.get('/:autoId', AutoController.getAutoById);
router.get('/', AutoController.getAllAutos);
router.put('/:autoId', AutoController.updateAuto);
router.delete('/:autoId', AutoController.deleteAuto);

module.exports = router;
