const SearchHistory = require("../models/searchHistory.model.js");
const ShowsEpisodes = require("../models/FeaturedStreaming.model.js");

const addSearchHistory = async (searchHistoryData) => {
  try {
    return await SearchHistory.create(searchHistoryData);
    // console.log(searchHistoryData);
  } catch (error) {
    throw error;
  }
};

const getSearchHistoryById = async (searchHistoryId) => {
  try {
    return await SearchHistory.findById(searchHistoryId);
  } catch (error) {
    throw error;
  }
};
const getSearchHistoryByUserId = async (UserId) => {
  try {
    const filter = { user_id: UserId };
    const searchHistory = await SearchHistory.find(filter);
    const populatedSearchHistory = [];

    for (const item of searchHistory) {
      const showEpisodeData = await ShowsEpisodes.findOne({
        _id: item.show_id,
      });

      const populatedItem = {
        ...item.toObject(),
        createdOn: new Date(item.createdOn)
          .toISOString()
          .replace(/T/, " ")
          .replace(/\..+/, ""), // Format the createdOn field
        showData: showEpisodeData,
      };

      populatedSearchHistory.push(populatedItem);
    }

    return populatedSearchHistory;
  } catch (error) {
    throw error;
  }
};

const SearchHistoryByUserIdV2 = async (UserId, limit, offset) => {
  try {
    const filter = { user_id: UserId };
    const searchHistory = await SearchHistory.find(filter)
      .sort({ createdOn: -1 })
      .limit(limit)
      .skip(offset);

    const populatedSearchHistory = [];

    for (const item of searchHistory) {
      const showEpisodeData = await ShowsEpisodes.findOne({
        _id: item.show_id,
      }).select("-episodes");

      let episodeDetails = null;
      const showEpisodeData1 = await ShowsEpisodes.findOne({
        _id: item.show_id,
      });
      if (item.episode_id) {
        // Find the episode details in the show's episodes array
        episodeDetails = showEpisodeData1.episodes.find(
          (episode) => episode._id.toString() === item.episode_id
        );
      }

      const populatedItem = {
        ...item.toObject(),
        createdOn: new Date(item.createdOn)
          .toISOString()
          .replace(/T/, " ")
          .replace(/\..+/, ""),
        show: showEpisodeData,
        ...(episodeDetails && { episode: episodeDetails }),
      };

      populatedSearchHistory.push(populatedItem);
    }

    return populatedSearchHistory;
  } catch (error) {
    throw error;
  }
};

const getAllSearchHistorys = async () => {
  try {
    return await SearchHistory.find();
  } catch (error) {
    throw error;
  }
};

const updateSearchHistory = async (searchHistoryId, updateData) => {
  try {
    return await SearchHistory.findByIdAndUpdate(searchHistoryId, updateData, {
      new: true,
    });
  } catch (error) {
    throw error;
  }
};

const deleteSearchHistory = async (searchHistoryId) => {
  try {
    return await SearchHistory.findByIdAndDelete(searchHistoryId);
  } catch (error) {
    throw error;
  }
};

const deletemanySearchHistory = async (searchHistoryId) => {
  try {
    console.log("Deleting search history for user_id:", searchHistoryId);
    const test = await SearchHistory.deleteMany({ user_id: searchHistoryId });
    console.log("Delete operation result:", test);
    return test;
  } catch (error) {
    throw error;
  }
};

const searchByShow = async (user_id, limit, offset) => {
  try {
    const searchHistory = await SearchHistory.find({ user_id })
      .select("-episode_id")
      .sort({ createdOn: -1 });

    const showIds = [...new Set(searchHistory.map((record) => record.show_id))];

    if (showIds.length === 0) {
      return { data: [], total_count: 0 };
    }

    const showDetails = await ShowsEpisodes.find({
      _id: { $in: showIds },
    })
      .select("-episodes")
      .skip(offset)
      .limit(limit);

    if (showDetails.length === 0) {
      return { data: [], total_count: 0 };
    }

    const showDetailsMap = showDetails.reduce((acc, show) => {
      acc[show._id] = show;
      return acc;
    }, {});

    const uniqueSearchHistory = searchHistory.reduce((acc, record) => {
      if (
        showDetailsMap[record.show_id] &&
        !acc.some((item) => item.show_id === record.show_id)
      ) {
        acc.push({
          ...record.toObject(),
          show: showDetailsMap[record.show_id],
        });
      }
      return acc;
    }, []);

    // for total_count
    const showDetails1 = await ShowsEpisodes.find({
      _id: { $in: showIds },
    });
    const totalCount = showDetails1.length;

    return { data: uniqueSearchHistory, total_count: totalCount };
  } catch (error) {
    console.error("Error fetching shows:", error);
    throw error;
  }
};

const searchByEpisode = async (user_id, limit, offset) => {
  try {
    const searchHistory = await SearchHistory.find({ user_id }).sort({
      createdOn: -1,
    });

    if (searchHistory.length === 0) {
      return { total_count: 0, data: [] };
    }

    const populatedItems = [];

    for (const item of searchHistory) {
      let episodeDetails = null;

      if (item.episode_id) {
        const showEpisodeData1 = await ShowsEpisodes.findOne({
          _id: item.show_id,
        });

        if (showEpisodeData1 && showEpisodeData1.episodes) {
          episodeDetails = showEpisodeData1.episodes.find(
            (episode) => episode._id.toString() === item.episode_id
          );
        }
      }

      if (episodeDetails) {
        const populatedItem = {
          ...item.toObject(),
          episode: episodeDetails,
        };

        populatedItems.push(populatedItem);
      }
    }

    if (populatedItems.length === 0) {
      return { total_count: 0, data: [] };
    }

    // Apply pagination to the populatedItems
    const paginatedItems = populatedItems.slice(offset, offset + limit);

    return { total_count: populatedItems.length, data: paginatedItems };
  } catch (error) {
    console.error("Error fetching shows:", error);
    throw error;
  }
};

module.exports = {
  addSearchHistory,
  getSearchHistoryById,
  getAllSearchHistorys,
  updateSearchHistory,
  deleteSearchHistory,
  getSearchHistoryByUserId,
  deletemanySearchHistory,
  SearchHistoryByUserIdV2,
  searchByShow,
  searchByEpisode,
};
