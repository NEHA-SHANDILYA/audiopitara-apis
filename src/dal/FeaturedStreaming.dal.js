const FeaturedStreaming = require("../models/FeaturedStreaming.model");
const ShowCount = require("../models/showcount.model");
const Count = require("../models/scbt.model");
const BannerModel = require("../models/banner.model");
const ShowCategory = require("../models/showcategory.model");
const { default: mongoose } = require("mongoose");

// Create a new show
const createShow = async (showData) => {
  try {
    const show = new FeaturedStreaming(showData);
    const newShow = await show.save();
    return newShow;
  } catch (err) {
    throw err;
  }
};

// Update all show publish status
const allPublishedShows = async () => {
  try {
    const show = await FeaturedStreaming.updateMany({}, [
      {
        $set: {
          // is_published: "1",
          is_published: {
            $cond: {
              if: { $eq: ["$is_published", "0"] },
              then: "1",
              else: {
                $cond: {
                  if: { $eq: ["$is_published", ""] },
                  then: "0",
                  else: "0",
                },
              },
            },
          },
        },
      },
    ]);
    return show;
  } catch (err) {
    throw err;
  }
};

//Update all show episode publish status
const allEpisodePublish = async (showId, episodes) => {
  try {
    if (Array.isArray(episodes)) {
      const result = await FeaturedStreaming.findOneAndUpdate(
        { _id: showId },
        { $set: { episodes } }
      );
      return result;
    } else {
      const { _id, is_published } = episodes;
      const query = { _id: showId };
      const updateDoc = {
        $set: { "episodes.$[i].is_published": is_published },
      };
      const options = {
        arrayFilters: [
          {
            "i._id": { _id },
          },
        ],
      };
      const result = await FeaturedStreaming.findOneAndUpdate(
        query,
        updateDoc,
        options
      );
      return result;
    }
  } catch (err) {
    throw err;
  }
};

// Get all shows
const getAllShows = async () => {
  try {
    const shows = await FeaturedStreaming.find({});
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllShowDetails = async () => {
  try {
    const shows = await FeaturedStreaming.find({}, { episodes: 0 }); // Exclude 'episodes' field
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllShowsdashboard = async () => {
  try {
    const shows = await FeaturedStreaming.find(
      {},
      { show_description: 0, episodes: 0 }
    );
    return shows;
  } catch (err) {
    throw err;
  }
};
// Get all home shows
const getShows = async () => {
  try {
    const shows = await FeaturedStreaming.find({});
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAlllimitShows = async (data) => {
  try {
    const shows = await FeaturedStreaming.find({})
      .sort({ show_publish_date: -1 })
      .skip(data.start)
      .limit(data.end - data.start);
    return shows;
  } catch (err) {
    throw err;
  }
};

// const getonlyshows = async (showId) => {
//   try {
//     const shows = await FeaturedStreaming.findOne({ _id: showId })
//       .sort({ show_publish_date: -1 })
//       .select('-episodes');
//     return shows;
//   } catch (err) {
//     throw err;
//   }
// };

const episodeDetails = async (episodeId) => {
  try {
    const details = await FeaturedStreaming.findOne({
      "episodes._id": episodeId,
    });
    if (!details) {
      throw new Error("Episode not found");
    }
    const episodeDetails = details?.episodes?.find(
      (item) => item?.id === episodeId
    );
    const { episode_name, episode_duration } = episodeDetails;
    return { episode_name, episode_duration };
  } catch (err) {
    throw err;
  }
};

const getonlyshows = async (showId) => {
  try {
    const show = await FeaturedStreaming.findOne({ _id: showId })
      .sort({ show_publish_date: -1 })
      .select("-episodes");
    if (!show) {
      throw new Error("Show not found");
    }

    const categoryNames = [];
    for (const categoryId of show.category_id) {
      const category = await ShowCategory.findById(categoryId);
      if (category) {
        categoryNames.push({ id: categoryId, name: category.category_name });
      }
    }

    const updatedShow = show.toObject();
    updatedShow.categories = categoryNames;

    return updatedShow;
  } catch (err) {
    throw err;
  }
};

const showsEpisodes = async (showId, limit, offset) => {
  try {
    // Find the featured streaming document by showId
    const shows = await FeaturedStreaming.findOne({ _id: showId });

    // Sort episodes based on episode number
    shows.episodes.sort(
      (a, b) => parseInt(a.episode_number) - parseInt(b.episode_number)
    );

    // Get the total length of the episodes array
    const totalEpisodes = shows.episodes.length;

    // Apply limit and offset to the sorted episodes array
    const paginatedEpisodes = shows.episodes.slice(offset, offset + limit);

    // Modify the response to include the totalEpisodes key
    const response = {
      ...shows.toObject(), // Convert mongoose object to plain JavaScript object
      episodes: paginatedEpisodes,
      totalEpisodes: totalEpisodes,
    };

    return response;
  } catch (err) {
    throw err;
  }
};

const getShowDetailsByName = async (name) => {
  try {
    const shows = await FeaturedStreaming.find({
      show_name: { $regex: new RegExp(`.*${name}.*`, "i") },
    });
    if (!shows || shows.length === 0) {
      return [];
    } else {
      return shows;
    }
  } catch (err) {
    throw err;
  }
};

const getnewReleases = async () => {
  try {
    // Assuming 'FeaturedStreaming' is your Mongoose model
    const shows = await FeaturedStreaming.find({
      show_publish_date: {
        $gte: new Date(new Date() - 1000 * 60 * 60 * 24 * 14),
      },
    });

    return shows;
  } catch (err) {
    throw err;
  }
};

const addBanner = async (BannerData) => {
  try {
    console.log("addbanner dal", BannerData);
    const banner = new BannerModel(BannerData);
    const addBanner = await banner.save();
    return addBanner;
  } catch (err) {
    throw err;
  }
};

const getAllBannerDal = async () => {
  try {
    const banner = await BannerModel.find({});
    return banner;
  } catch (err) {
    throw err;
  }
};


const getAllShowsByHighListensLast7Days = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const shows = await FeaturedStreaming.aggregate([
      {
        $match: {
          show_publish_date: { $gte: sevenDaysAgo },
          total_listens: { $gt: "0" }, // Exclude shows with total_listens equal to 0
        },
      },
      {
        $addFields: {
          total_listens: { $toInt: "total_listens" }, // Convert total_listens to an integer
        },
      },
      {
        $sort: { total_listens: -1 }, // Sort by total_listens in descending order (high listens first)
      },
    ]);

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllAudiobooks = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const shows = await FeaturedStreaming.aggregate([
      {
        $match: {
          // show_publish_date: { $gte: sevenDaysAgo },
          // total_listens: { $gt: '0' }, // Exclude shows with total_listens equal to 0
          show_type: "Audio Book",
        },
      },
      {
        $addFields: {
          total_listens: { $toInt: "$total_listens" }, // Convert total_listens to an integer
        },
      },
      {
        $sort: { total_listens: -1 }, // Sort by total_listens in descending order (high listens first)
      },
    ]);

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllAudioDrama = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const shows = await FeaturedStreaming.aggregate([
      {
        $match: {
          // show_publish_date: { $gte: sevenDaysAgo },
          // total_listens: { $gt: '0' }, // Exclude shows with total_listens equal to 0
          show_type: "Audio Drama",
          show_language: "Hindi",
        },
      },
      {
        $addFields: {
          total_listens: { $toInt: "$total_listens" }, // Convert total_listens to an integer
        },
      },
      {
        $sort: { total_listens: -1 }, // Sort by total_listens in descending order (high listens first)
      },
    ]);

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllShortStories = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const shows = await FeaturedStreaming.aggregate([
      {
        $match: {
          // show_publish_date: { $gte: sevenDaysAgo },
          // total_listens: { $gt: '0' }, // Exclude shows with total_listens equal to 0
          show_type: "Short Stories",
        },
      },
      {
        $addFields: {
          total_listens: { $toInt: "$total_listens" }, // Convert total_listens to an integer
        },
      },
      {
        $sort: { total_listens: -1 }, // Sort by total_listens in descending order (high listens first)
      },
    ]);

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllPoadcast = async () => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const shows = await FeaturedStreaming.aggregate([
      {
        $match: {
          // show_publish_date: { $gte: sevenDaysAgo },
          // total_listens: { $gt: '0' }, // Exclude shows with total_listens equal to 0
          show_type: "Podcast",
        },
      },
      {
        $addFields: {
          total_listens: { $toInt: "$total_listens" }, // Convert total_listens to an integer
        },
      },
      {
        $sort: { total_listens: -1 }, // Sort by total_listens in descending order (high listens first)
      },
    ]);

    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllMarathi = async () => {
  try {
    const shows = await FeaturedStreaming.find({ show_language: "Marathi " });
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllGujarati = async () => {
  try {
    const shows = await FeaturedStreaming.find({ show_language: "Gujarati" });
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllBhojpuri = async () => {
  try {
    const shows = await FeaturedStreaming.find({ show_language: "Bhojpuri" });
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllBengali = async () => {
  try {
    const shows = await FeaturedStreaming.find({ show_language: "Bengali" });
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllPunjabi = async () => {
  try {
    const shows = await FeaturedStreaming.find({ show_language: "Punjabi" });
    return shows;
  } catch (err) {
    throw err;
  }
};

const getShowBySlug = async (show_slug) => {
  try {
    const show = await FeaturedStreaming.find(show_slug);
    return show;
  } catch (err) {
    throw err;
  }
};

const getShowByName = async (show_name) => {
  try {
    const shows = await FeaturedStreaming.find({
      show_name: { $regex: show_name?.replace(/^ /, "")?.split(" ")[0] },
    });
    return shows;
  } catch (err) {
    throw err;
  }
};

// Get show by ID
const getShowById = async (showId) => {
  try {
    const show = await FeaturedStreaming.findById(showId);
    return show;
  } catch (err) {
    throw err;
  }
};

// Update show by ID
const updateShowById = async (showId, updatedData) => {
  try {
    const show = await FeaturedStreaming.findByIdAndUpdate(
      showId,
      updatedData,
      { new: true }
    );
    return show;
  } catch (err) {
    throw err;
  }
};

// Delete show by ID
const deleteShowById = async (showId) => {
  try {
    await FeaturedStreaming.findByIdAndDelete(showId);
  } catch (err) {
    throw err;
  }
};

const deleteEpisodeById = async (showId, episodeId) => {
  try {
    return await FeaturedStreaming.updateOne(
      { _id: showId },
      { $pull: { episodes: { _id: episodeId } } }
    );
  } catch (err) {
    console.log("err", err?.message);
    throw err;
  }
};

const deleteBannerById = async (bannerId) => {
  try {
    await BannerModel.findByIdAndDelete(bannerId);
  } catch (err) {
    throw err;
  }
};

const addShowCount = async (showListen) => {
  try {
    // Check if a record with the same show_id and user_id already exists
    const existingRecord = await ShowCount.findOne({
      show_id: showListen.show_id,
      user_id: showListen.user_id,
    });

    if (existingRecord) {
      existingRecord.count += 1;
      const updatedShow = await existingRecord.save();
      return updatedShow;
    } else {
      const show = new ShowCount(showListen);
      const newShow = await show.save();
      return newShow;
    }
  } catch (err) {
    throw err;
  }
};

// add count per -- 60 sec --
const addCount = async (showListen) => {
  try {
    const show = new Count(showListen);
    const newShow = await show.save();
    return newShow;
  } catch (err) {
    throw err;
  }
};

const getAllShowsCount = async () => {
  try {
    const shows = await ShowCount.aggregate([
      {
        $group: {
          _id: "$show_id",
          show_listen_count: { $addToSet: "$user_id" },
        },
      },
      {
        $project: {
          _id: 0,
          show_id: "$_id",
          show_listen_count: { $size: "$show_listen_count" },
        },
      },
    ]);

    const enhancedShows = await Promise.all(
      shows.map(async (show) => {
        try {
          const showDetails = await FeaturedStreaming.findOne({
            _id: show.show_id,
          });
          return {
            ...show,
            show_details: showDetails,
          };
        } catch (err) {
          // Log the error and continue
          // console.error(`Error fetching details for show_id: ${show.show_id}`, err);
          return null; // Return null for invalid entries
        }
      })
    );

    // Filter out the null entries
    return enhancedShows.filter((show) => show !== null);
  } catch (err) {
    throw err;
  }
};

const getAllCount = async () => {
  try {
    const shows = await Count.aggregate([
      {
        $group: {
          _id: "$show_id",
          unique_users: { $addToSet: "$user_id" }, // Gather unique user IDs per show
          total_count: { $sum: 1 }, // Count total users per show
        },
      },
      {
        $project: {
          _id: 0,
          show_id: "$_id",
          unique_count: { $size: "$unique_users" }, // Count unique users per show
          total_count: 1,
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

// find episode by episode id

// const getEpisodes = async (episode_id) => {
//   try {

//     const show = await FeaturedStreaming.findOne(
//       { "episodes._id": episode_id },
//       { "episodes.$": 1, _id: 1 }
//     );

//     if (!show) {
//       return null;
//     }

//     const episodeData = show.episodes[0].toObject();

//     const durationParts = episodeData.episode_duration.split(":");
//     const hours = parseInt(durationParts[0], 10);
//     const minutes = parseInt(durationParts[1], 10);
//     const seconds = parseInt(durationParts[2], 10);

//     const episodeDurationInMilliseconds =
//       (hours * 3600 + minutes * 60 + seconds) * 1000;

//     episodeData.episode_duration_v2 = episodeDurationInMilliseconds;

//     // Include show_id in the returned object
//     episodeData.show_id = show._id.toString();

//     return episodeData;
//   } catch (err) {
//     throw err;
//   }
// };

const getEpisodes = async (episode_id) => {
  try {
    const show = await FeaturedStreaming.findOne(
      { "episodes._id": episode_id },
      { "episodes.$": 1, _id: 1 }
    );

    if (!show) {
      return null;
    }

    const episodeData = show.episodes[0].toObject();

    const durationParts = episodeData.episode_duration.split(":");
    const hours = parseInt(durationParts[0], 10);
    const minutes = parseInt(durationParts[1], 10);
    const seconds = parseInt(durationParts[2], 10);

    const episodeDurationInMilliseconds =
      (hours * 3600 + minutes * 60 + seconds) * 1000;

    episodeData.episode_duration_v2 = episodeDurationInMilliseconds;

    episodeData.show_id = show._id.toString();

    const publishDate = new Date(episodeData.episode_publish_date);
    episodeData.episode_publish_millis = publishDate.getTime();

    return episodeData;
  } catch (err) {
    throw err;
  }
};

module.exports = {
  showsEpisodes,
  episodeDetails,
  getAllShowDetails,
  getonlyshows,
  addShowCount,
  allPublishedShows,
  allEpisodePublish,
  createShow,
  getShowByName,
  getAllShows,
  getShowBySlug,
  getShowById,
  updateShowById,
  deleteShowById,
  deleteEpisodeById,
  getnewReleases,
  getAllShowsByHighListensLast7Days,
  getAllAudiobooks,
  getAllAudioDrama,
  getAllShortStories,
  getAllPoadcast,
  getAllMarathi,
  getAllGujarati,
  getAllBhojpuri,
  getAllBengali,
  getAllPunjabi,
  addBanner,
  getAllBannerDal,
  deleteBannerById,
  getAlllimitShows,
  getShowDetailsByName,
  getAllShowsCount,
  addCount,
  getAllCount,
  getShows,
  getAllShowsdashboard,
  getEpisodes,
};
