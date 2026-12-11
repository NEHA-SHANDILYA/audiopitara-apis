const CoinBusiness = require('../../business.layer/coin.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');



const getUserCoins = async (req, res) => {
  const userId = req.params.userId;
  try {
    const userCoins = await CoinBusiness.getCoinsByUserId(userId);
    if (userCoins) {
      successResponse(res, { message: 'User Coins Fetched', data: userCoins }, 200);
    } else {
      errorResponse(res, 'User not found.', 404);
    }
  } catch (error) {
    errorResponse(res, 'An error occurred while fetching coins', 500);
  }
};

const addCoinsToUser = async (req, res) => {
  const userId = req.params.userId;
  const coinsToAdd = parseInt(req.params.coinsToAdd, 10);
  try {
    const userCoins = await CoinBusiness.addCoinsToUser(userId, coinsToAdd);
    successResponse(res, { message: 'Coins added successfully', data: userCoins }, 200);
  } catch (error) {
    errorResponse(res, 'An error occurred while adding coins', 500);
  }
};

const removeCoinsFromUser = async (req, res) => {
  const userId = req.params.userId;
  const coinsToRemove = parseInt(req.params.coinsToRemove, 10);
  try {
    const userCoins = await CoinBusiness.removeCoinsFromUser(userId, coinsToRemove);
    successResponse(res, { message: 'Coins removed successfully', data: userCoins }, 200);
  } catch (error) {
    errorResponse(res, 'An error occurred while removing coins', 500);
  }
};

module.exports = {
  getUserCoins,
  addCoinsToUser,
  removeCoinsFromUser,
};
