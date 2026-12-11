const HomePageBusiness = require("../../business.layer/homePage.buisness");
const ShowsEpisodesModel = require("../../models/FeaturedStreaming.model");
const HomePageDAL = require("../../dal/homePage.dal");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const HomePage = require("../../models/homePage.model");

const addHomePage = async (req, res) => {
  try {
    const homeShowData = req.body;
    const newHomePage = await HomePageBusiness.addHomePage(homeShowData);
    successResponse(
      res,
      { message: "HomePage added successfully", data: newHomePage },
      201
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding homeShow.", 500);
  }
};

const getHomePageById = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    const homeShow = await HomePageBusiness.getHomePageById(homeShowId);

    for (const showDetail of homeShow.show_details) {
      // for (const showDetail of show.show_details) {
      const episodeData = await ShowsEpisodesModel.findOne({
        _id: showDetail.show_id,
      });

      if (episodeData) {
        const modifiedShowDetail = {
          show_name: episodeData.show_name,
          show_image: episodeData.show_image,
          // show_description: episodeData.show_description,
          update_frequency: episodeData.update_frequency,
          show_publish_date: episodeData.publish_date,
        };
        showDetail.show_details = modifiedShowDetail;
      }
      // }
    }

    successResponse(
      res,
      { message: "List of homeShows fetched successfully", data: homeShow },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the homeShows", 500);
  }
};

const getHomePagelimitById = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    const { limit } = req.query; // Get the limit from request query
    const parsedLimit = parseInt(limit); // Parse limit to integer

    if (isNaN(parsedLimit)) {
      // Check if limit is not a valid number
      return errorResponse(res, "Invalid limit parameter", 400);
    }

    const { offset = 0 } = req.query; // Get the offset from request query, default to 0 if not provided
    const parsedOffset = parseInt(offset); // Parse offset to integer

    if (isNaN(parsedOffset)) {
      // Check if offset is not a valid number
      return errorResponse(res, "Invalid offset parameter", 400);
    }

    const homeShow = await HomePageBusiness.getHomePageById(homeShowId);

    const total_show_details = homeShow.show_details.length; // Get the total count of show_details

    // Slice the show_details array based on the dynamic limit and offset
    const limitedShowDetails = homeShow.show_details.slice(
      parsedOffset,
      parsedOffset + parsedLimit
    );

    for (const showDetail of limitedShowDetails) {
      const episodeData = await ShowsEpisodesModel.findOne({
        _id: showDetail.show_id,
      });

      if (episodeData) {
        const modifiedShowDetail = {
          show_name: episodeData.show_name,
          show_image: episodeData.show_image,
          // show_description: episodeData.show_description,
          update_frequency: episodeData.update_frequency,
          show_publish_date: episodeData.publish_date,
        };
        showDetail.show_details = modifiedShowDetail;
      }
    }

    const modifiedHomeShow = {
      ...homeShow.toObject(),
      show_details: limitedShowDetails,
      total_show_details: total_show_details, // Add the total count of show_details
    };

    successResponse(
      res,
      {
        message: "List of homeShows fetched successfully",
        data: modifiedHomeShow,
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the homeShows", 500);
  }
};

// const getAllHomePage = async (req, res) => {
//   try {
//     const homeShows = await HomePageBusiness.getAllHomePage();
//     successResponse(
//       res,
//       { message: "List of homeShows fetched successfully", data: homeShows },
//       200
//     );
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, "An error occurred while fetching the homeShows", 500);
//   }
// };

const getAllHomePage = async (req, res) => {
  try {
    // Fetch all home shows
    let homeShows = await HomePageBusiness.getAllHomePage();
    // Fetch all show IDs to minimize DB queries
    const showIds = homeShows.flatMap((show) =>
      show.show_details.map((detail) => detail?.show_id)
    );

    // Fetch episode data for all show IDs concurrently
    const episodesData = await Promise.all(
      showIds.map((id) => ShowsEpisodesModel.findOne({ _id: id }))
    );

    // Create a map for quick lookup of episode data by ID
    const episodeMap = episodesData.reduce((acc, episode) => {
      if (episode) acc[episode._id] = episode;
      return acc;
    }, {});

    // Modify show details using episode data
    for (const show of homeShows) {
      for (const showDetail of show.show_details) {
        const episodeData = episodeMap[showDetail?.show_id];
        if (episodeData) {
          showDetail.show_details = {
            show_name: episodeData.show_name,
            show_image: episodeData.show_image,
            update_frequency: episodeData.update_frequency,
            show_publish_date: episodeData.publish_date,
            show_slug: episodeData.show_slug,
          };
        }
      }
    }

    // Sort homeShows array by section_order in ascending order
    homeShows.sort((a, b) => a.section_order - b.section_order);

    successResponse(
      res,
      { message: "List of homeShows fetched successfully", data: homeShows },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the homeShows", 500);
  }
};

const editBannerHome = async (req, res) => {
  try {
    const data = req.body;
    const updateBanner = await Promise.all(
      data?.map(async (item) => {
        const bannerUpdate = await HomePage.findOneAndUpdate(
          { _id: item?._id },
          { $set: { section_order: item?.section_order } }
        );
        return bannerUpdate;
      })
    );
    successResponse(
      res,
      { message: "Homepage order updated successfully", data: updateBanner },
      200
    );
  } catch (err) {
    errorResponse(res, "An error occurred while updating the homepage", 500);
  }
};

const getAllHomePageLimit = async (req, res) => {
  try {
    const { start, end } = req.params;
    const startIdx = parseInt(start) || 0;
    const endIdx = parseInt(end) || 10;

    // Fetch all home shows
    let homeShows = await HomePageDAL.getAllHomePagelimit();

    // Sort homeShows array by section_order in ascending order
    homeShows.sort((a, b) => a.section_order - b.section_order);

    const totalHomeShowsCount = homeShows.length;

    // Filter homeShows array based on start and end indices
    homeShows = homeShows.filter(
      (show, index) => index >= startIdx && index <= endIdx
    );

    // Fetch all show IDs to minimize DB queries
    const showIds = homeShows.flatMap((show) =>
      show.show_details.map((detail) => detail.show_id)
    );

    // Fetch episode data for all show IDs concurrently
    const episodesData = await Promise.all(
      showIds.map((id) => ShowsEpisodesModel.findOne({ _id: id }))
    );

    // Create a map for quick lookup of episode data by ID
    const episodeMap = episodesData.reduce((acc, episode) => {
      if (episode) acc[episode._id] = episode;
      return acc;
    }, {});

    // Modify show details using episode data
    for (const show of homeShows) {
      for (const showDetail of show.show_details) {
        const episodeData = episodeMap[showDetail.show_id];
        if (episodeData) {
          showDetail.show_details = {
            show_name: episodeData.show_name,
            show_image: episodeData.show_image,
            update_frequency: episodeData.update_frequency,
            show_publish_date: episodeData.publish_date,
            show_slug: episodeData.show_slug,
          };
        }
      }
    }
    console.log("homeShows: ", homeShows);
    successResponse(
      res,
      {
        message: "List of homeShows fetched successfully",
        data: homeShows,
        totalCount: totalHomeShowsCount,
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the homeShows", 500);
  }
};

const getAllHomePagination = async (req, res) => {
  try {
    const { limit, offset } = req.query;
    const limitValue = parseInt(limit) || 10000;
    const offsetValue = parseInt(offset) || 0;

    // Fetch all home shows
    let homeShows = await HomePageDAL.getAllHomePagelimit();
    const totalHomeShowsCount = homeShows.length;

    homeShows.sort((a, b) => a.section_order - b.section_order);

    homeShows = homeShows.slice(offsetValue, offsetValue + limitValue);

    const showIds = homeShows.flatMap((show) =>
      show.show_details.map((detail) => detail.show_id)
    );

    const episodesData = await Promise.all(
      showIds.map((id) => ShowsEpisodesModel.findOne({ _id: id }))
    );

    const episodeMap = episodesData.reduce((acc, episode) => {
      if (episode) acc[episode._id] = episode;
      return acc;
    }, {});

    for (const show of homeShows) {
      for (const showDetail of show.show_details) {
        const episodeData = episodeMap[showDetail.show_id];
        if (episodeData) {
          showDetail.show_details = {
            show_name: episodeData.show_name,
            show_image: episodeData.show_image,
            update_frequency: episodeData.update_frequency,
            show_publish_date: episodeData.publish_date,
            show_slug: episodeData.show_slug,
          };
        }
      }
    }

    // console.log("homeShows: ", homeShows);
    successResponse(
      res,
      {
        message: "List of homeShows fetched successfully",
        data: homeShows,
        total_count: totalHomeShowsCount, // Change key to snake_case
      },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the homeShows", 500);
  }
};

const updateHomePage = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    const updateData = req.body;
    const updatedHomePage = await HomePageBusiness.updateHomePage(
      homeShowId,
      updateData
    );
    successResponse(
      res,
      { message: "HomePage updated successfully", data: updatedHomePage },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the homeShow", 500);
  }
};

const updateHomePageOrder = async (req, res) => {
  try {
    const updateData = req.body;
    const updatedHomePage = await HomePageBusiness.updateHomePageOrder(
      updateData
    );
    successResponse(
      res,
      { message: "HomePage updated successfully", data: updatedHomePage },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the homeShow", 500);
  }
};

const deleteHomePage = async (req, res) => {
  try {
    const { homeShowId } = req.params;
    await HomePageBusiness.deleteHomePage(homeShowId);
    successResponse(res, { message: "HomePage deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the homeShow", 500);
  }
};

module.exports = {
  addHomePage,
  getHomePageById,
  getAllHomePage,
  editBannerHome,
  updateHomePage,
  updateHomePageOrder,
  deleteHomePage,
  getAllHomePageLimit,
  getHomePagelimitById,
  getAllHomePagination,
};
