// models/coin.model.js
const mongoose = require('mongoose');

const coinSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    unique: true,
  },
  coins: {
    type: Number,
    default: 0,
    min: 0,
  },
  lastEpisodePlayedAt: {
    type: Date,
    default: null,
  },
  totalEpisodePlayed: {
    type: Number,
    default: 0,
    min: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: null,
  },
});

const Coin = mongoose.model('Coin', coinSchema);

module.exports = Coin;
