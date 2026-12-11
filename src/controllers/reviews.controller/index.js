const ReviewsBusiness = require('../../business.layer/reviews.business');
const { successResponse, errorResponse } = require('../../../utils/helper/response');

const addReview = async (req, res) => {
  try {
    const reviewData = req.body;
    const newReview = await ReviewsBusiness.addReview(reviewData);
    successResponse(res, { message: 'Review added successfully', data: newReview }, 201);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while adding the review', 500);
  }
};

const getReviewById = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const review = await ReviewsBusiness.getReviewById(reviewId);
    successResponse(res, { message: 'Review fetched successfully', data: review }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the review', 500);
  }
};

const getReviewByItem = async (req, res) => {
  try {
    const { show_id } = req.params;
    console.log(show_id)
    const review = await ReviewsBusiness.getReviewByItem(show_id);
    successResponse(res, { message: 'Review fetched successfully', data: review }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the review', 500);
  }
};


const getReviewByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const review = await ReviewsBusiness.getReviewByUser(user_id);
    successResponse(res, { message: 'Review fetched successfully', data: review }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the review', 500);
  }
};


const getAllReviews = async (req, res) => {
  try {
    const reviews = await ReviewsBusiness.getAllReviews();
    console.log(reviews)
    successResponse(res, { message: 'List of reviews fetched successfully', data: reviews }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the reviews', 500);
  }
};


const getAllReviewsAndLikesByUser = async (req, res) => {
  try {
    const user_id = req.body.user_id;
    const reviews = await ReviewsBusiness.getAllReviewsAndLikesByUser(user_id);
    console.log(reviews)
    successResponse(res, { message: 'List of reviews fetched successfully', data: reviews }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while fetching the reviews', 500);
  }
};


const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const updateData = req.body;
    const updatedReview = await ReviewsBusiness.updateReview(reviewId, updateData);
    successResponse(res, { message: 'Review updated successfully', data: updatedReview }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while updating the review', 500);
  }
};

const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    await ReviewsBusiness.deleteReview(reviewId);
    successResponse(res, { message: 'Review deleted successfully' }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, 'An error occurred while deleting the review', 500);
  }
};

// Add other controller functions as needed

module.exports = {
  addReview,
  getReviewById,
  getAllReviews,
  updateReview,
  deleteReview,
  getReviewByItem,
  getReviewByUser,
  getAllReviewsAndLikesByUser
};
