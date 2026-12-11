const FeaturedStreamingDAL = require("../../dal/FeaturedStreaming.dal");

const createShow = async (showData) => {
  try {
    const newShow = await FeaturedStreamingDAL.createShow(showData);
    return newShow;
  } catch (err) {
    throw err;
  }
};

const allPublishedShows = async () => {
  try {
    const newShow = await FeaturedStreamingDAL.allPublishedShows();
    return newShow;
  } catch (err) {
    throw err;
  }
};

const allEpisodePublish = async (showId, episodes) => {
  try {
    const newShow = await FeaturedStreamingDAL.allEpisodePublish(
      showId,
      episodes
    );
    return newShow;
  } catch (err) {
    throw err;
  }
};

const getAllBanner = async () => {
  try {
    const banner = await FeaturedStreamingDAL.getAllBannerDal();
    return banner;
  } catch (err) {
    throw err;
  }
};

const addBanner = async (BannerData) => {
  try {
    const newBanner = await FeaturedStreamingDAL.addBanner(BannerData);
    return newBanner;
  } catch (err) {
    throw err;
  }
};

const getAllShows = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllShows();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllShowDetails = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllShowDetails();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAlllimitShows = async (data) => {
  try {
    const shows = await FeaturedStreamingDAL.getAlllimitShows(data);
    return shows;
  } catch (err) {
    throw err;
  }
};

const getDetailsByName = async (name) => {
  try {
    const shows = await FeaturedStreamingDAL.getShowDetailsByName(name);
    return shows;
  } catch (err) {
    throw err;
  }
};

const getnewReleases = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getnewReleases();
    return shows;
  } catch (err) {
    throw err;
  }
};
const getAllShowsByHighListensLast7Days = async () => {
  try {
    const shows =
      await FeaturedStreamingDAL.getAllShowsByHighListensLast7Days();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllAudiobooks = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllAudiobooks();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllAudioDrama = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllAudioDrama();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllShortStories = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllShortStories();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllPoadcast = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllPoadcast();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllMarathi = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllMarathi();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllGujarati = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllGujarati();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllBhojpuri = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllBhojpuri();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllBengali = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllBengali();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getAllPunjabi = async () => {
  try {
    const shows = await FeaturedStreamingDAL.getAllPunjabi();
    return shows;
  } catch (err) {
    throw err;
  }
};

const getShowBySlug = async (slug) => {
  try {
    const show = await FeaturedStreamingDAL.getShowBySlug(slug);
    return show;
  } catch (err) {
    throw err;
  }
};

const getShowByName = async (name) => {
  try {
    const show = await FeaturedStreamingDAL.getShowByName(name);
    return show;
  } catch (err) {
    throw err;
  }
};

const getShowById = async (showId) => {
  try {
    const show = await FeaturedStreamingDAL.getShowById(showId);
    return show;
  } catch (err) {
    throw err;
  }
};

const updateShowById = async (showId, updatedData) => {
  try {
    if (!updatedData || updatedData !== undefined) {
      const updatedShow = await FeaturedStreamingDAL.updateShowById(
        showId,
        updatedData
      );
      return updatedShow;
    } else {
      return {};
    }
  } catch (err) {
    throw err;
  }
};

const deleteShowById = async (showId) => {
  try {
    await FeaturedStreamingDAL.deleteShowById(showId);
  } catch (err) {
    throw err;
  }
};

const deleteEpisodeById = async (showId, episodeId) => {
  try {
    const result = await FeaturedStreamingDAL.deleteEpisodeById(showId, episodeId);
  } catch (err) {
    throw err;
  }
};

const deleteBannerById = async (bannerId) => {
  try {
    await FeaturedStreamingDAL.deleteBannerById(bannerId);
  } catch (err) {
    throw err;
  }
};

module.exports = {
  createShow,
  getAllShowDetails,
  allPublishedShows,
  allEpisodePublish,
  getAllShows,
  getShowBySlug,
  getShowByName,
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
  getAllBanner,
  deleteBannerById,
  getDetailsByName,
  getAlllimitShows,
};
