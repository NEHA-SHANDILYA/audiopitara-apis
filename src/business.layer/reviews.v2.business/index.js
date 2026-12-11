const ReviewsDAL = require('../../dal/reviewes.v2.dal');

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

// Add other business logic functions as needed

module.exports = {
  addReview,
  getReviewById,
  getAllReviews,
  updateReview,
  deleteReview,
  getReviewByItem,
  getReviewByUser
};
