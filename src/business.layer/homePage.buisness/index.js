const HomePageDAL = require("../../dal/homePage.dal");

const addHomePage = async (homePageData) => {
  try {
    return await HomePageDAL.addHomePage(homePageData);
  } catch (error) {
    throw error;
  }
};

const getHomePageById = async (homePageId) => {
  try {
    return await HomePageDAL.getHomePageById(homePageId);
  } catch (error) {
    throw error;
  }
};

//Section By ID with limit functionality:

// const getHomePageById = async (homePageId, startIdx, limitCount) => {
//   try {
//     return await HomePageDAL.getHomePageById(homePageId, startIdx, limitCount);
//   } catch (error) {
//     throw error;
//   }
// };


const getAllHomePage = async () => {
  try {
    return await HomePageDAL.getAllHomePage();
  } catch (error) {
    throw error;
  }
};

const updateHomePage = async (homePageId, updateData) => {
  try {
    return await HomePageDAL.updateHomePage(homePageId, updateData);
  } catch (error) {
    throw error;
  }
};

const updateHomePageOrder = async (updateData) => {
  try {
    return await HomePageDAL.updateHomePageOrder(updateData);
  } catch (error) {
    throw error;
  }
};

const deleteHomePage = async (homePageId) => {
  try {
    return await HomePageDAL.deleteHomePage(homePageId);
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
};
