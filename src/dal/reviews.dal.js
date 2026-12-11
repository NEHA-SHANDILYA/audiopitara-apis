const { Review, ReviewReply } = require('../models/reviews.model');
const Like = require('../models/like.model');

const addReview = async (reviewData) => {
  try {
    const newReview = new Review(reviewData);
    return await newReview.save();
  } catch (error) {
    throw error;
  }
};

const getReviewById = async (reviewId) => {
  try {
    return await Review.findById(reviewId);
  } catch (error) {
    throw error;
  }
};

const getReviewByItem = async (show_id) => {
  try {
    // Construct a filter object with the show_id field
    const filter = { show_id: show_id };

    // Use the filter object to find reviews
    return await Review.find(filter);
  } catch (error) {
    throw error;
  }
};

const getReviewByUser = async (user_id) => {
  try {
    // Construct a filter object with the user_id field
    const filter = { user_id: user_id };

    // Use the filter object to find reviews
    return await Review.find(filter);
  } catch (error) {
    throw error;
  }
};


const getAllReviews = async () => {
  try {
    // Fetch all reviews
    const reviews = await Review.find();

    // Fetch all likes
    const likes = await Like.find();

    // Map reviews and populate review_likes array with likes and like count
    const reviewsWithLikes = reviews.map(review => {
      // Find likes for the current review
      const reviewLikes = likes.filter(like =>
        like.review_id.toString() === review._id.toString()
      );

      // Map likes to the desired structure
      const mappedLikes = reviewLikes.map(like => ({
        user_id: like.user_id.toString(),
        is_liked: like.is_liked
      }));

      // Calculate like count
      const likeCount = reviewLikes.filter(like => like.is_liked).length;

      // Add review_likes array and like count to the review
      return {
        ...review.toObject(),
        review_likes: mappedLikes,
        like_count: likeCount
      };
    });

    return reviewsWithLikes;
  } catch (error) {
    throw error;
  }
};




// const getAllReviewsAndLikesByUser = async (user_id) => {
//   try {
//     // Fetch all reviews
//     const reviews = await Review.find();

//     // Fetch all likes for the user
//     const likes = await Like.find({ user_id });

//     // Aggregate likes to count and group by review_id
//     const likeCounts = await Like.aggregate([
//       {
//         $match: { user_id }
//       },
//       {
//         $group: {
//           _id: "$review_id",
//           count: { $sum: 1 }
//         }
//       }
//     ]);

//     // Create a map for efficient lookup of like counts
//     const likeCountsMap = new Map(likeCounts.map(likeCount => [likeCount._id.toString(), likeCount.count]));

//     // Map reviews and populate review_likes properties
//     const reviewsWithLikes = reviews.map(review => {
//       const review_id_str = review._id.toString();
//       const likeCount = likeCountsMap.get(review_id_str) || 0;

//       // Find likes for the current review
//       const reviewLikes = likes.filter(like =>
//         like.review_id.toString() === review_id_str
//       );

//       // Map likes to the desired structure
//       const mappedLikes = reviewLikes.map(like => ({
//         review_id: like.review_id.toString(),
//         user_id: like.user_id.toString(),
//         is_liked: like.is_liked
//       }));

//       // Add review_likes properties to the review
//       return {
//         ...review.toObject(),
//         review_likes: mappedLikes.length > 0 ? mappedLikes : [],
//         like_count: likeCount,
//         user_id: user_id
//       };
//     });

//     return reviewsWithLikes;
//   } catch (error) {
//     throw error;
//   }
// };
const getAllReviewsAndLikesByUser = async (user_id) => {
  try {
    const specificUserId = user_id
    // Fetch all reviews
    const reviews = await Review.find();

    // Fetch all likes
    const likes = await Like.find({ user_id: specificUserId });

    // Map reviews and populate review_likes array with likes and like count
    const reviewsWithLikes = reviews.map(review => {
      // Find likes for the current review
      const reviewLikes = likes.filter(like =>
        like.review_id.toString() === review._id.toString()
      );

      // Map likes to the desired structure
      const mappedLikes = reviewLikes.map(like => ({
        user_id: like.user_id.toString(),
        is_liked: like.is_liked
      }));

      // Calculate like count
      const likeCount = reviewLikes.filter(like => like.is_liked).length;

      // Add review_likes array and like count to the review
      return {
        ...review.toObject(),
        review_likes: mappedLikes,
        like_count: likeCount
      };
    });

    return reviewsWithLikes;
  } catch (error) {
    throw error;
  }
};

const updateReview = async (reviewId, updateData) => {
  try {
    return await Review.findByIdAndUpdate(reviewId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteReview = async (reviewId) => {
  try {
    return await Review.findByIdAndDelete(reviewId);
  } catch (error) {
    throw error;
  }
};

// Add other data access functions as needed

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
