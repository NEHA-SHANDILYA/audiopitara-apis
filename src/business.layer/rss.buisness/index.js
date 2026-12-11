const rssDal = require("../../dal/rss.dal");

const getFeeds = async () => {
  try {
    return await rssDal.feedDetails();
  } catch (error) {
    throw error;
  }
};

const updateFeeds = async (show, body) => {
  try {
    return await rssDal.updateFeed(show, body);
  } catch (error) {
    throw error;
  }
};

const deleteFeeds = async (show) => {
  try {
    return await rssDal.deleteFeed(show);
  } catch (error) {
    throw error;
  }
};

const fetchFeeds = async (show) => {
  try {
    return await rssDal.fetchFeed(show);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getFeeds,
  updateFeeds,
  deleteFeeds,
  fetchFeeds,
};
