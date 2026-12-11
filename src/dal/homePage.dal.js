const HomePage = require("../models/homePage.model.js");
const FeaturedStreaming = require("../models/FeaturedStreaming.model.js");
const { mongoose } = require("mongoose");
const { ObjectId } = require("mongoose").Types;

const addHomePage = async (homePageData) => {
  try {
    const { section_name } = homePageData;
    const details = await HomePage.find({ section_name });
    if (details?.length === 0) {
      return await HomePage.create(homePageData);
    } else {
      return {};
    }
  } catch (error) {
    throw error;
  }
};

const getHomePageById = async (homePageId) => {
  try {
    return await HomePage.findById(homePageId);
  } catch (error) {
    throw error;
  }
};

//Section By ID with limit functionality:

// const getHomePageById = async (homePageId, startIdx, limitCount) => {
//   try {
//     const sectionDetails = await HomePage.findById(homePageId);
//     const { show_details } = sectionDetails;
//     const modifiedSectionDetails = await HomePage.find(
//       { _id: homePageId },
//       { show_details: { $slice: [startIdx, limitCount] } }
//     );
//     return { result: modifiedSectionDetails, total: show_details.length };
//   } catch (error) {
//     throw error;
//   }
// };

const getAllHomePagelimit = async () => {
  try {
    const shows = await HomePage.find({ section_visibility: 1 });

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

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllHomePage = async () => {
  try {
    const shows = await HomePage.find();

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

    return shows;
  } catch (err) {
    throw err;
  }
};

const updateHomePage = async (homePageId, updateData) => {
  try {
    return await HomePage.findByIdAndUpdate(homePageId, updateData, {
      new: true,
    });
  } catch (error) {
    throw error;
  }
};

const updateHomePageOrder = async (updateData) => {
  try {
    const updateOrder = updateData?.map(async (data) => {
      const updateDetails = await HomePage.findByIdAndUpdate(
        { _id: data._id },
        { $set: { section_order: data?.section_order } },
        { new: true }
      );
      return updateDetails;
    });
    const updateAll = await Promise.all(updateOrder);
    return updateAll;
  } catch (error) {
    throw error;
  }
};

const deleteHomePage = async (homePageId) => {
  try {
    return await HomePage.findByIdAndDelete(homePageId);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addHomePage,
  getHomePageById,
  getAllHomePage,
  updateHomePage,
  updateHomePageOrder,
  deleteHomePage,
  getAllHomePagelimit,
};
