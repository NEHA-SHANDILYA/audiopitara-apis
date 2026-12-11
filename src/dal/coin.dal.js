// dal/coin.dal.js
const Coin = require('../models/coin.model');

const getCoinsByUserId = async (userId) => {
  try {
    const coin = await Coin.findOne({ userId });
    return coin;
  } catch (error) {
    throw error;
  }
};

const addCoinsToUser = async (userId, coinsToAdd) => {
  try {
    const existingCoin = await Coin.findOne({ userId });
    if (existingCoin) {
      existingCoin.coins += coinsToAdd;
      existingCoin.totalSongsPlayed += 1;
      existingCoin.updatedAt = new Date();
      await existingCoin.save();
      return existingCoin;
    } else {
      const newCoin = new Coin({
        userId,
        coins: coinsToAdd,
        lastSongPlayedAt: new Date(),
        totalSongsPlayed: 1,
      });
      await newCoin.save();
      return newCoin;
    }
  } catch (error) {
    throw error;
  }
};

const removeCoinsFromUser = async (userId, coinsToRemove) => {
  try {
    const existingCoin = await Coin.findOne({ userId });
    if (existingCoin) {
      existingCoin.coins = Math.max(existingCoin.coins - coinsToRemove, 0);
      existingCoin.updatedAt = new Date();
      await existingCoin.save();
      return existingCoin;
    } else {
      throw new Error('User not found.');
    }
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getCoinsByUserId,
  addCoinsToUser,
  removeCoinsFromUser,
};
