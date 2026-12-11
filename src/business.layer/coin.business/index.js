const CoinDAL = require('../../dal/coin.dal');



const addCoinsToUser = async (userId, coinsToAdd) => {
  try {
    const userCoins = await CoinDAL.addCoinsToUser(userId, coinsToAdd);
    return userCoins;
  } catch (error) {
    throw error;
  }
};

const removeCoinsFromUser = async (userId, coinsToRemove) => {
  try {
    const userCoins = await CoinDAL.removeCoinsFromUser(userId, coinsToRemove);
    return userCoins;
  } catch (error) {
    throw error;
  }
};

const getCoinsByUserId = async (userId) => {
  try {
    const userCoins = await CoinDAL.getCoinsByUserId(userId);
    return userCoins;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addCoinsToUser,
  removeCoinsFromUser,
  getCoinsByUserId,
};
