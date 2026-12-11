const SearchBusiness = require("../../business.layer/search.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");
const {
  getSearchShownameById,
  getSearchEpisodeByName,
  searchByShow,
  searchByEpisode
} = require("../../dal/search.dal");

const addSearch = async (req, res) => {
  try {
    const searchData = req.body;
    const newSearch = await SearchBusiness.addSearch(searchData);
    successResponse(
      res,
      { message: "Search added successfully", data: newSearch },
      201
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the search", 500);
  }
};

const getSearchById = async (req, res) => {
  try {
    const { searchId } = req.params;
    const search = await SearchBusiness.getSearchById(searchId);
    successResponse(
      res,
      { message: "Search fetched successfully", data: search },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the search", 500);
  }
};

const getAllSearchs = async (req, res) => {
  try {
    const keyword = req.params.keyword;
    const searchs = await SearchBusiness.getAllSearchs(keyword);
    successResponse(
      res,
      { message: "List of searchs fetched successfully", data: searchs },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the searchs", 500);
  }
};

const updateSearch = async (req, res) => {
  try {
    const { searchId } = req.params;
    const updateData = req.body;
    const updatedSearch = await SearchBusiness.updateSearch(
      searchId,
      updateData
    );
    successResponse(
      res,
      { message: "Search updated successfully", data: updatedSearch },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the search", 500);
  }
};

const deleteSearch = async (req, res) => {
  try {
    const { searchId } = req.params;
    await SearchBusiness.deleteSearch(searchId);
    successResponse(res, { message: "Search deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the search", 500);
  }
};

// Add other controller functions as needed
// const searchShowByName = async (req, res) => {
//   try {
//     const keyword = req.query.keyword;
//     const {limit, offset} = req.query;
    
//     if (!keyword || keyword.length < 4) {
//       return errorResponse(res, "Keyword should be at least 4 characters long", 400);
//     }

//     const results = await getSearchShownameById(keyword,limit, offset);
//     successResponse(
//       res,
//       { message: "Search fetched successfully", results },
//       200
//     );
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, "An error occurred while fetching the search", 500);
//   }
// };
const searchShowByName = async (req, res) => {
  try {
    const { keyword, limit, offset } = req.query;
    
    // if (!keyword || keyword.length < 4) {
    //   return errorResponse(res, "Keyword should be at least 4 characters long", 400);
    // }

    const { total_count, data } = await getSearchShownameById(keyword, limit, offset);
    successResponse(
      res,
      { message: "Search fetched successfully", total_count, data },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the search", 500);
  }
};


const getSearchEpisode = async (req, res) => {
  try {
    const keyword = req.query.keyword;
    const {limit, offset} = req.query;
    // if (!keyword || keyword.length < 4) {
    //   return errorResponse(res, "Keyword should be at least 4 characters long", 400);
    // }
    // const results = await getSearchEpisodeByName(keyword,limit, offset);
    const { total_count, data } = await getSearchEpisodeByName(keyword, limit, offset);
    successResponse(
      res,
      { message: "Search fetched successfully", total_count,data },
      200
    );
    // res.json(results);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the search", 500);
  }
};




module.exports = {
  addSearch,
  getSearchById,
  getAllSearchs,
  updateSearch,
  deleteSearch,
  searchShowByName,
  getSearchEpisode,

};
