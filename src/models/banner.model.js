const mongoose = require("mongoose");

const bannerSchema = new mongoose.Schema({
  show_id: {
    type: String,
    required: true,
  },
  banner_order: {
    type: Number,
    default: 0,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
  
});

const Banner = mongoose.model("Banner", bannerSchema);

module.exports = Banner;
