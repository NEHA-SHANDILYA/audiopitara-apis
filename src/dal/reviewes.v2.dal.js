const { Reviewv2 } = require('../models/reviews.v2.model');
const Like = require('../models/like.model')
const User = require('../models/user.model');

const addReview = async (reviewData) => {
  try {
    const newReview = new Reviewv2(reviewData);
    return await newReview.save();
  } catch (error) {
    throw error;
  }
};

const getReviewById = async (reviewId) => {
  try {
    return await Reviewv2.findById(reviewId);
  } catch (error) {
    throw error;
  }
};

// const getReviewByItem = async (show_id, limit, offset) => {
//   try {
//     const filter = { show_id: show_id };

//     // Query to get reviews with pagination
//     const reviewsv2 = await Reviewv2.find(filter);
//     const reviews = await Reviewv2.find(filter)
//       .limit(limit)
//       .skip(offset);

//     // Query to get the total count of reviews
//     const totalReviewsCount = await Reviewv2.countDocuments(filter);

//     // Calculate average rating without altering individual ratings
//     let totalRating = 0;
//     let totalReviews = 0;
//     for (const review of reviewsv2) {
//       totalRating += parseInt(review.review_rating);
//       totalReviews++;
//     }

//     let averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;

//     const response = {
//       show_review_data: reviews.map(review => ({
//         ...review._doc,
//         user_name: `${review.firstName} ${review.lastName}`,
//         review_date: new Date(review.review_date).toLocaleString('en-US', {timeZone: 'Asia/Kolkata'})
//       })),
//       show_total_rating: parseFloat(averageRating.toFixed(1)),
//       total_reviews_count: totalReviewsCount
//     };

//     return response;
//   } catch (error) {
//     throw error;
//   }
// };


const getReviewByItem = async (show_id, limit, offset) => {
  try {
    const filter = { show_id: show_id };

 
    const reviewsv2 = await Reviewv2.find(filter);
    const reviews = await Reviewv2.find(filter)
      .limit(limit)
      .skip(offset);

    const totalReviewsCount = await Reviewv2.countDocuments(filter);


    let totalRating = 0;
    let totalReviews = 0;
    for (const review of reviewsv2) {
      totalRating += parseInt(review.review_rating);
      totalReviews++;
    }

    let averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;

  
    const userIds = reviews.map(review => review.user_id);
    const users = await User.find({ _id: { $in: userIds } });

  
    const userMap = users.reduce((map, user) => {
      map[user._id] = user;
      return map;
    }, {});

    const response = {
      show_review_data: reviews.map(review => {
        const user = userMap[review.user_id];
        if (user) {
          return {
            ...review._doc,
            user_name: `${user.firstName} ${user.lastName}`,
            user_image: user.user_image,
            review_date: new Date(review.review_date).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
          };
        } else {
          return {
            ...review._doc,
            user_name: '',
            user_image: '',
            review_date: new Date(review.review_date).toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
          };
        }
      }),
      show_total_rating: parseFloat(averageRating.toFixed(1)),
      total_reviews_count: totalReviewsCount
    };

    return response;
  } catch (error) {
    console.error('Error in getReviewByItem:', error);
    throw error;
  }
};


  

const getReviewByUser = async (user_id) => {
  try {
    // Construct a filter object with the user_id field
    const filter = { user_id: user_id };

    // Use the filter object to find reviews
    return await Reviewv2.find(filter);
  } catch (error) {
    throw error;
  }
};


const getAllReviews = async () => {
  try {
    // Fetch all reviews
    const reviews = await Reviewv2.find();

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


const updateReview = async (reviewId, updateData) => {
  try {
    return await Reviewv2.findByIdAndUpdate(reviewId, updateData, { new: true });
  } catch (error) {
    throw error;
  }
};

const deleteReview = async (reviewId) => {
  try {
    return await Reviewv2.findByIdAndDelete(reviewId);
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
  getReviewByUser

};
