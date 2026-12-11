const Search = require("../models/search.model");
const Show = require("../models/FeaturedStreaming.model");
// const FeaturedStreaming = require("../models/FeaturedStreaming.model");
const {
  successResponse,
  errorResponse,
} = require("../../utils/helper/response");

const addSearch = async (searchData) => {
  try {
    const newSearch = new Search(searchData);
    return await newSearch.save();
  } catch (error) {
    throw error;
  }
};

const getSearchById = async (searchId) => {
  try {
    return await Search.findById(searchId);
  } catch (error) {
    throw error;
  }
};

const getAllSearchs = async (keyword) => {
  try {
    return await Show.find({ $text: { $search: `"${keyword}"` } });
  } catch (error) {
    throw error;
  }
};

const updateSearch = async (searchId, updateData) => {
  try {
    return await Search.findByIdAndUpdate(searchId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteSearch = async (searchId) => {
  try {
    return await Search.findByIdAndDelete(searchId);
  } catch (error) {
    throw error;
  }
};

// Add other data access functions as needed
// search showname
const getSearchShownameById = async (keyword, limit, offset) => {
  try {
    const skip = offset ? parseInt(offset) : 0;

    const totalCount = await Show.countDocuments({
      $or: [
        { show_name: { $regex: keyword, $options: "i" } },
        { show_slug: { $regex: keyword, $options: "i" } },
      ],
    });

    const results = await Show.find(
      {
        $or: [
          { show_name: { $regex: keyword, $options: "i" } },
          { show_slug: { $regex: keyword, $options: "i" } },
        ],
      },
      {
        show_name: 1,
        show_slug: 1,
        show_image: 1,
        show_total_durations: 1,
        show_description: 1,
        show_type: 1,
        show_narrator: 1,
        show_writer: 1,
        show_artist: 1,
        show_podcaster: 1,
      }
    )
      .skip(skip)
      .limit(limit ? parseInt(limit) : 10);

    const modifiedResults = {
      total_count: totalCount,
      data: results,
    };

    return modifiedResults;
  } catch (error) {
    throw error;
  }
};

// search episode

const getSearchEpisodeByName = async (keyword, limit, offset) => {
  try {
    limit = parseInt(limit);
    offset = parseInt(offset);

    let pipeline = [
      { $unwind: "$episodes" },
      {
        $match: {
          $or: [
            { "episodes.episode_name": { $regex: keyword, $options: "i" } },
            { "episodes.episode_slug": { $regex: keyword, $options: "i" } },
          ],
        },
      },
      {
        $project: {
          showId: "$_id",
          _id: "$episodes._id",
          episode_name: "$episodes.episode_name",
          episode_slug: "$episodes.episode_slug",
          episode_audio: "$episodes.episode_audio",
          episode_description: "$episodes.episode_description",
          episode_image: "$episodes.episode_image",
          episode_duration: "$episodes.episode_duration",
          episode_type: "$episodes.episode_type",
          episode_writer: "$episodes.episode_writer",
          episode_narrator: "$episode.episode_narrator",
          episode_podcaster: "$episodes.episode_podcaster",
          episode_artist: "$episodes.episode_artist",
        },
      },
    ];

    if (limit === 0 && offset === 0) {
      const results = await Show.aggregate(pipeline);
      return { total_count: results.length, data: results };
    }

    const countPipeline = [...pipeline, { $count: "total_count" }];
    const totalCountResult = await Show.aggregate(countPipeline);

    const totalCount =
      totalCountResult.length > 0 ? totalCountResult[0].total_count : 0;

    pipeline.push({ $skip: offset });
    pipeline.push({ $limit: limit });

    const results = await Show.aggregate(pipeline);
    return { total_count: totalCount, data: results };
  } catch (error) {
    throw error;
  }
};



module.exports = {
  addSearch,
  getSearchById,
  getAllSearchs,
  updateSearch,
  deleteSearch,
  getSearchShownameById,
  getSearchEpisodeByName,
  
};
