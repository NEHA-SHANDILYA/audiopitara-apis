const HomeShowDAL = require('../../dal/homeShow.dal');

const BannerModel = require("../../models/banner.model");

const User = require('../../models/user.model');

const Playlist = require("../../models/playlist.model");

const Listen = require("../../models/listen.model");

const addHomeShow = async (homeShowData) => {
  try {
    return await HomeShowDAL.addHomeShow(homeShowData);
  } catch (error) {
    if (error.code === 11000 && error.keyPattern && error.keyPattern.name === 1) {
      throw new Error('HomeShow with this name is already registered.');
    } else {
      throw error;
    }
  }
};

const getHomeShowById = async (homeShowId) => {
  try {
    return await HomeShowDAL.getHomeShowById(homeShowId);
  } catch (error) {
    throw error;
  }
};

const getAllHomeShow = async () => {
  try {
    return await HomeShowDAL.getAllHomeShow();
  } catch (error) {
    throw error;
  }
};

const updateHomeShow = async (homeShowId, updateData) => {
  try {
    return await HomeShowDAL.updateHomeShow(homeShowId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteHomeShow = async (homeShowId) => {
  try {
    return await HomeShowDAL.deleteHomeShow(homeShowId);
  } catch (error) {
    throw error;
  }
};

// new home show api

const homeShowNew = async (user_id) => {
  try {
    const Banner = await BannerModel.find();
    const Users = await User.findById(user_id).select('firstName lastName email user_image');

    if (!Users) {
      return {
        success: false,
        message: 'User not found',
      };
    }

    const Playlists = await Playlist.find({ user_id, is_favourite: false }).limit(12);

   
    const listenDocument = await Listen.findOne({ user_id });

    let incompleteEpisodes = [];
    if (listenDocument && listenDocument.episode) {
      incompleteEpisodes = listenDocument.episode
        .filter(episode => episode.is_complete === false)
        .slice(0, 12);
    }

    const userDetail = {
      name: `${Users.firstName} ${Users.lastName}`,
      email: Users.email,
      user_image: Users.user_image,
    };

    return {
      success: true,
      data: [
        {
          view_type: "Banner",
          items: Banner,
        },
        {
          view_type: "userDetails",
          item: userDetail,
        },
        {
          view_type: "Playlists",
          items: Playlists,
        },
        {
          view_type: "Listen",
          items: incompleteEpisodes,
        },
      ],
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};





module.exports = {
  addHomeShow,
  getHomeShowById,
  getAllHomeShow,
  updateHomeShow,
  deleteHomeShow,
  homeShowNew
};
