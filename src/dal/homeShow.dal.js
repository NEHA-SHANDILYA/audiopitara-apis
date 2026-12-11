const HomeShow = require('../models/homeShow.model.js');
const FeaturedStreaming = require('../models/FeaturedStreaming.model.js');

const addHomeShow = async (homeShowData) => {
  try {
    return await HomeShow.create(homeShowData);
  } catch (error) {
    throw error;
  }
};

const getHomeShowById = async (homeShowId) => {
  try {
    return await HomeShow.findById(homeShowId);
  } catch (error) {
    throw error;
  }
};

// const getAllHomeShow = async () => {
//   try {
//     return await HomeShow.find();
//   } catch (error) {
//     throw error;
//   }
// };
const getAllHomeShow = async () => {
  try {
    const shows = await HomeShow.aggregate([
      {
        $group: {
          _id: "$show_id",
          show_custom_type: { $first: "$show_custom_type" },
          primary_id: { $first: "$_id" },
        },
      },
      {
        $project: {
          _id: 0,
          show_id: "$_id",
          show_custom_type: 1,
           primary_id: { $toString: "$primary_id" },
        },
      },
    ]);

    const enhancedShows = await Promise.all(
      shows.map(async (show) => {
        const showDetails = await FeaturedStreaming.findOne({
          _id: show.show_id,
        });
        return {
          ...show,
          show_details: showDetails,
        };
      })
    );

    return enhancedShows;
  } catch (err) {
    throw err;
  }
};


const updateHomeShow = async (homeShowId, updateData) => {
  try {
    return await HomeShow.findByIdAndUpdate(homeShowId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteHomeShow = async (homeShowId) => {
  try {
    return await HomeShow.findByIdAndDelete(homeShowId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addHomeShow,
  getHomeShowById,
  getAllHomeShow,
  updateHomeShow,
  deleteHomeShow,
};
