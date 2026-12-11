const express = require('express');
const router = express.Router();
const CoinController = require('../controllers/coin.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.get('/:userId', CoinController.getUserCoins);
router.post('/:userId/add/:coinsToAdd', CoinController.addCoinsToUser);
router.post('/:userId/remove/:coinsToRemove', CoinController.removeCoinsFromUser);

module.exports = router;
