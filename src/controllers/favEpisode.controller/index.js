// controller.js
const business = require("../../business.layer/favEpisode.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

// Create a new favorite episode entry
const createFavEpisode = async (req, res) => {
  try {
    const result = await business.createFavEpisode(req.body);
    successResponse(res, result, 201);
  } catch (error) {
    errorResponse(
      res,
      "Error creating favorite episode: " + error.message,
      500
    );
  }
};

// Get a favorite episode by ID
const getFavEpisodeById = async (req, res) => {
  try {
    const result = await business.getFavEpisodeById(req.params.id);
    if (result) {
      successResponse(res, result, 200);
    } else {
      errorResponse(res, "Favorite episode not found", 404);
    }
  } catch (error) {
    errorResponse(
      res,
      "Error fetching favorite episode by ID: " + error.message,
      500
    );
  }
};

// Get favorite episodes by user_id
const getFavEpisodesByUserId = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;
    const result = await business.getFavEpisodesByUserId(
      req.params.userId,
      limit,
      offset
    );
    successResponse(res, result, 200);
  } catch (error) {
    errorResponse(
      res,
      "Error fetching favorite episodes by user ID: " + error.message,
      500
    );
  }
};

// Delete a favorite episode by ID
const deleteFavEpisodeById = async (req, res) => {
  try {
    const result = await business.deleteFavEpisodeById(req.params.id);
    if (result) {
      successResponse(res, "Favorite episode deleted successfully", 200);
    } else {
      errorResponse(res, "Favorite episode not found", 404);
    }
  } catch (error) {
    errorResponse(
      res,
      "Error deleting favorite episode by ID: " + error.message,
      500
    );
  }
};

const checkFavEpisodesByUserId = async (req, res) => {
  try {
    const { userId, episodeId } = req.body;

    if (!userId || !episodeId) {
      return errorResponse(res, "episodeId and userId are required", 400);
    }

    const result = await business.checkFavEpisodesByUserId(userId, episodeId);

    if (result && result.length > 0) {
      return successResponse(res, {
        exists: true,
        result: result,
      });
    } else {
      return successResponse(res, {
        exists: false,
      });
    }
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

const deleteFavEpisodeByUserIdAndEpisodeId = async (req, res) => {
  try {
    const { user_id, episode_id } = req.body;
    if (!user_id || !episode_id) {
      return errorResponse(res, "Missing user_id or episode_id in request body", 400);
    }
    const result = await business.deleteFavEpisodeByUserIdAndEpisodeId(user_id, episode_id);
    if (result) {
      successResponse(res, "Favorite episode deleted successfully", 200);
    } else {
      errorResponse(res, "Favorite episode not found", 404);
    }
  } catch (error) {
    errorResponse(
      res,
      "Error deleting favorite episode: " + error.message,
      500
    );
  }
};



module.exports = {
  createFavEpisode,
  getFavEpisodeById,
  getFavEpisodesByUserId,
  deleteFavEpisodeById,
  checkFavEpisodesByUserId,
  deleteFavEpisodeByUserIdAndEpisodeId
};
