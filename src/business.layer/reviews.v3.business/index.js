const ReviewsDAL = require("../../dal/reviewes.v3.dal");

const addReview = async (reviewData) => {
  try {
    return await ReviewsDAL.addReview(reviewData);
  } catch (error) {
    throw error;
  }
};

const getReviewById = async (reviewId) => {
  try {
    return await ReviewsDAL.getReviewById(reviewId);
  } catch (error) {
    throw error;
  }
};

const getReviewByItem = async (show_id, limit, offset) => {
  try {
    return await ReviewsDAL.getReviewByItem(show_id, limit, offset);
  } catch (error) {
    throw error;
  }
};

const getReviewByEpisode = async (show_id, limit, offset) => {
  try {
    return await ReviewsDAL.getReviewByEpisode(show_id, limit, offset);
  } catch (error) {
    throw error;
  }
};

const getReviewByUser = async (user_id) => {
  try {
    return await ReviewsDAL.getReviewByUser(user_id);
  } catch (error) {
    throw error;
  }
};

const getAllReviews = async () => {
  try {
    return await ReviewsDAL.getAllReviews();
  } catch (error) {
    throw error;
  }
};

const updateReview = async (reviewId, updateData) => {
  try {
    return await ReviewsDAL.updateReview(reviewId, updateData);
  } catch (error) {
    throw error;
  }
};

const deleteReview = async (reviewId) => {
  try {
    return await ReviewsDAL.deleteReview(reviewId);
  } catch (error) {
    throw error;
  }
};

// add like to show-episode

const toggleLikeReview = async (reviewId, userId) => {
  try {
    return await ReviewsDAL.toggleLikeReview(reviewId, userId);
  } catch (error) {
    throw error;
  }
};

// Add other business logic functions as needed
const addComment = async (reviewId, commentData) => {
  try {
    return await ReviewsDAL.addComment(reviewId, commentData);
  } catch (error) {
    throw error;
  }
};

const getCommentById = async (reviewId, commentId) => {
  try {
    return await ReviewsDAL.getCommentById(reviewId, commentId);
  } catch (error) {
    throw error;
  }
};

const editComment = async (reviewId, commentId, commentData) => {
  try {
    return await ReviewsDAL.editComment(reviewId, commentId, commentData);
  } catch (error) {
    throw error;
  }
};

const deleteComment = async (reviewId, commentId) => {
  try {
    return await ReviewsDAL.deleteComment(reviewId, commentId);
  } catch (error) {
    throw error;
  }
};

const likeComment = async (reviewId, commentId, userId) => {
  try {
    return await ReviewsDAL.likeComment(reviewId, commentId, userId);
  } catch (error) {
    throw error;
  }
};

const verifyReview = async (show_id, user_id) => {
  try {
    const review = await ReviewsDAL.checkReviewExists(show_id, user_id);
    return review;
  } catch (err) {
    throw new Error(err.message);
  }
};

const reviewById = async (reviewId) => {
  try {
    return await ReviewsDAL.reviewById(reviewId);
  } catch (error) {
    throw error;
  }
};

const reviewReplyById = async (reviewId, limit, offset) => {
  try {
    return await ReviewsDAL.reviewReplyById(reviewId, limit, offset);
  } catch (error) {
    throw error;
  }
};

module.exports = {
  addReview,
  getReviewById,
  getAllReviews,
  updateReview,
  deleteReview,
  getReviewByItem,
  getReviewByUser,
  addComment,
  getCommentById,
  editComment,
  deleteComment,
  likeComment,
  toggleLikeReview,
  getReviewByEpisode,
  verifyReview,
  reviewById,
  reviewReplyById,
};
