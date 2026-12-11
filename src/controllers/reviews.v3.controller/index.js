const ReviewsBusiness = require("../../business.layer/reviews.v3.business");
const {
  successResponse,
  errorResponse,
} = require("../../../utils/helper/response");

// const addReview = async (req, res) => {
//   try {
//     const reviewData = req.body;
//     const newReview = await ReviewsBusiness.addReview(reviewData);
//     successResponse(
//       res,
//       { message: "Review added successfully", data: newReview },
//       201
//     );
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, "An error occurred while adding the review", 500);
//   }
// };

const addReview = async (req, res) => {
  try {
    const reviewData = req.body;
    const newReview = await ReviewsBusiness.addReview(reviewData);
    if (newReview && newReview.review_date) {
      const user_name = `${newReview.firstName} ${newReview.lastName}`;
      const modifiedReview = {
        _id: newReview._id,
        review_text: newReview.review_text,
        review_rating: newReview.review_rating,
        show_id: newReview.show_id,
        episode_id: newReview.episode_id,
        user_id: newReview.user_id,
        likes: newReview.likes,
        review_date: newReview.review_date,
        review_date_millis: new Date(newReview.review_date).getTime(),
        comments: newReview.comments,
        user_image: newReview.user_image,
        user_name: user_name,
        __v: newReview.__v,
      };

      successResponse(
        res,
        { message: "Review added successfully", data: modifiedReview },
        200
      );
    } else {
      successResponse(
        res,
        { message: "Review fetched successfully", data: newReview },
        200
      );
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the review", 500);
  }
};


const getReviewById = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const review = await ReviewsBusiness.getReviewById(reviewId);

    if (review && review.review_date) {
      // Explicitly construct the response object
      const modifiedReview = {
        _id: review._id,
        review_text: review.review_text,
        review_rating: review.review_rating,
        show_id: review.show_id,
        episode_id: review.episode_id,
        user_id: review.user_id,
        likes: review.likes,
        review_date: review.review_date,
        review_date_millis: new Date(review.review_date).getTime(),
        comments: review.comments,
        user_image: review.user_image,
        firstName: review.firstName,
        lastName: review.lastName,
        __v: review.__v,
      };

      successResponse(
        res,
        { message: "Review fetched successfully", data: modifiedReview },
        200
      );
    } else {
      successResponse(
        res,
        { message: "Review fetched successfully", data: review },
        200
      );
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the review", 500);
  }
};



const getReviewByItem = async (req, res) => {
  try {
    const { show_id } = req.params;
    console.log(show_id);
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const review = await ReviewsBusiness.getReviewByItem(
      show_id,
      limit,
      offset
    );

    // Add review_date_v3 to each review
    if (review && review.show_review_data) {
      review.show_review_data = review.show_review_data.map((r) => {
        return {
          ...r,
          review_date_millis: new Date(r.review_date).getTime(),
        };
      });
    }

    successResponse(
      res,
      { message: "Review fetched successfully", data: review },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the review", 500);
  }
};

const getReviewByEpisode = async (req, res) => {
  try {
    const { episode_id } = req.params;
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const review = await ReviewsBusiness.getReviewByEpisode(
      episode_id,
      limit,
      offset
    );

    // Add review_date_v3 to each review
    if (review && review.show_review_data) {
      review.show_review_data = review.show_review_data.map((r) => {
        return {
          ...r,
          review_date_millis: new Date(r.review_date).getTime(),
        };
      });
    }

    successResponse(
      res,
      { message: "Review fetched successfully", data: review },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the review", 500);
  }
};

const getReviewByUser = async (req, res) => {
  try {
    const { user_id } = req.params;
    const review = await ReviewsBusiness.getReviewByUser(user_id);
    successResponse(
      res,
      { message: "Review fetched successfully", data: review },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the review", 500);
  }
};

const getAllReviews = async (req, res) => {
  try {
    const reviews = await ReviewsBusiness.getAllReviews();
    console.log(reviews);
    successResponse(
      res,
      { message: "List of reviews fetched successfully", data: reviews },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the reviews", 500);
  }
};

const updateReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const updateData = req.body;
    const updatedReview = await ReviewsBusiness.updateReview(
      reviewId,
      updateData
    );
    successResponse(
      res,
      { message: "Review updated successfully", data: updatedReview },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the review", 500);
  }
};

const deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    await ReviewsBusiness.deleteReview(reviewId);
    successResponse(res, { message: "Review deleted successfully" }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the review", 500);
  }
};

// add like to show-episode
const toggleLikeReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const { userId } = req.body;

    // Validate input
    if (!reviewId || !userId) {
      return errorResponse(res, "Missing required parameters", 400);
    }

    const updatedReview = await ReviewsBusiness.toggleLikeReview(
      reviewId,
      userId
    );

    successResponse(
      res,
      { message: "Like status updated successfully", data: updatedReview },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the like status", 500);
  }
};

// Add other controller functions as needed
const addComment = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const commentData = req.body;
    const updatedReview = await ReviewsBusiness.addComment(
      reviewId,
      commentData
    );
    successResponse(
      res,
      { message: "Comment added successfully", data: updatedReview },
      201
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while adding the comment", 500);
  }
};

const getCommentById = async (req, res) => {
  try {
    const { reviewId, commentId } = req.params;
    const review = await ReviewsBusiness.getCommentById(reviewId, commentId);

    if (!review) {
      return errorResponse(res, "Review or comment not found", 404);
    }

    const comment = review.comments.id(commentId);

    if (!comment) {
      return errorResponse(res, "Comment not found", 404);
    }

    const commentWithLikeCount = {
      ...comment.toObject(),
      likeCount: comment.likes.length,
    };

    successResponse(res, { data: commentWithLikeCount }, 200);
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the comment", 500);
  }
};

const editComment = async (req, res) => {
  try {
    const { reviewId, commentId } = req.params;
    const commentData = req.body;
    const updatedReview = await ReviewsBusiness.editComment(
      reviewId,
      commentId,
      commentData
    );

    if (!updatedReview) {
      return errorResponse(res, "Review or comment not found", 404);
    }

    successResponse(
      res,
      { message: "Comment updated successfully", data: updatedReview },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while updating the comment", 500);
  }
};

const deleteComment = async (req, res) => {
  try {
    const { reviewId, commentId } = req.params;
    const updatedReview = await ReviewsBusiness.deleteComment(
      reviewId,
      commentId
    );

    if (!updatedReview) {
      return errorResponse(res, "Review or comment not found", 404);
    }

    successResponse(
      res,
      { message: "Comment deleted successfully", data: updatedReview },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while deleting the comment", 500);
  }
};

const likeComment = async (req, res) => {
  try {
    const { reviewId, commentId } = req.params;
    const { user_id } = req.body; // Extract user_id from the request body
    const updatedReview = await ReviewsBusiness.likeComment(
      reviewId,
      commentId,
      user_id
    );
    successResponse(
      res,
      { message: "Comment liked/unliked successfully", data: updatedReview },
      200
    );
  } catch (error) {
    console.error(error);
    errorResponse(
      res,
      "An error occurred while liking/unliking the comment",
      500
    );
  }
};

const checkReview = async (req, res) => {
  try {
    const { show_id, user_id } = req.body;

    if (!show_id || !user_id) {
      return errorResponse(res, "show_id and user_id are required", 400);
    }

    const review = await ReviewsBusiness.verifyReview(show_id, user_id);

    if (review) {
      const review_date_millis = review.review_date
        ? new Date(review.review_date).getTime()
        : null;

      return successResponse(res, {
        exists: true,
        review: {
          ...review.toObject(),
          review_date_millis,
        },
      });
    } else {
      return successResponse(res, { exists: false });
    }
  } catch (err) {
    return errorResponse(res, err.message);
  }
};

// const reviewById = async (req, res) => {
//   try {
//     const { reviewId } = req.params;
//     const review = await ReviewsBusiness.reviewById(reviewId);
//     successResponse(
//       res,
//       { message: "Review fetched successfully", data: review },
//       200
//     );
//   } catch (error) {
//     console.error(error);
//     errorResponse(res, "An error occurred while fetching the review", 500);
//   }
// };

const reviewById = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const review = await ReviewsBusiness.reviewById(reviewId);
    if (review) {
      const review_date_millis = review.review_date
        ? new Date(review.review_date).getTime()
        : null;

      successResponse(
        res,
        {
          message: "Review fetched successfully",
          data: {
            ...review,
            review_date_millis,
          },
        },
        200
      );
    }
  } catch (error) {
    console.error(error);
    errorResponse(res, "An error occurred while fetching the review", 500);
  }
};

const reviewReplyById = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const limit = parseInt(req.query.limit) || 10;
    const offset = parseInt(req.query.offset) || 0;

    const review = await ReviewsBusiness.reviewReplyById(
      reviewId,
      limit,
      offset
    );

    if (!review) {
      return errorResponse(res, "Review not found", 404);
    }

    if (review.comments && Array.isArray(review.comments)) {
      review.comments = review.comments
        .sort((a, b) => new Date(b.comment_date) - new Date(a.comment_date))
        .map((comment) => ({
          ...comment,
          comment_date_millis: comment.comment_date
            ? new Date(comment.comment_date).getTime()
            : null,
        }));
    }

    return successResponse(
      res,
      {
        message: "Review fetched successfully",
        data: review,
      },
      200
    );
  } catch (error) {
    console.error("Error fetching review replies:", error);
    return errorResponse(
      res,
      "An error occurred while fetching the review",
      500
    );
  }
};

// const reviewReplyById = async (req, res) => {
//   try {
//     const { reviewId } = req.params;
//     const limit = parseInt(req.query.limit) || 10;
//     const offset = parseInt(req.query.offset) || 0;

//     const review = await ReviewsBusiness.reviewReplyById(
//       reviewId,
//       limit,
//       offset
//     );

//     if (!review) {
//       return errorResponse(res, "Review not found", 404);
//     }

//     if (review.comments && Array.isArray(review.comments)) {
//       review.comments = review.comments
//         .sort((a, b) => new Date(b.comment_date) - new Date(a.comment_date))
//         .map((comment) => ({
//           ...comment,
//           comment_date_millis: comment.comment_date
//             ? new Date(comment.comment_date).getTime()
//             : null,
//         }));
//     }

//     return successResponse(
//       res,
//       {
//         message: "Review fetched successfully",
//         data: review,
//       },
//       200
//     );
//   } catch (error) {
//     console.error("Error fetching review replies:", error);
//     return errorResponse(
//       res,
//       "An error occurred while fetching the review",
//       500
//     );
//   }
// };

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
  checkReview,
  reviewById,
  reviewReplyById,
};
