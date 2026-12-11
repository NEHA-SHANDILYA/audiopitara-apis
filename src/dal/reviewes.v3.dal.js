const { Reviewv3 } = require("../models/reviews.v3.model");
const Like = require("../models/like.model");
const User = require("../models/user.model");

const addReview = async (reviewData) => {
  try {
    const newReview = new Reviewv3(reviewData);
    return await newReview.save();
  } catch (error) {
    throw error;
  }
};

// const addReview = async (reviewData) => {
//   try {
//     // Fetch user details from the Users table
//     const user = await User.findOne({ _id: reviewData.user_id }, 'firstName lastName user_image');

//     if (!user) {
//       throw new Error('User not found');
//     }

//     // Construct the user_name from first_name and lastName
//     const user_name = `${user.firstName} ${user.lastName}`;
//     console.log(user_name)
//     // Add user_name and user_image to the reviewData
//     reviewData.user_name = user_name;
//     reviewData.user_image = user.user_image;

//     // Create and save the new review
//     const newReview = new Reviewv3(reviewData);
//     return await newReview.save();
//   } catch (error) {
//     throw error;
//   }
// };

const getReviewById = async (reviewId) => {
  try {
    return await Reviewv3.findById(reviewId);
  } catch (error) {
    throw error;
  }
};

// for show

const getReviewByItem = async (show_id, limit, offset) => {
  try {
    // Updated filter to include reviews where episode_id is not present
    const filter = { show_id: show_id, episode_id: { $exists: false } };

    // Fetch all reviews that match the filter
    const reviewsv3 = await Reviewv3.find(filter);
    const reviews = await Reviewv3.find(filter).limit(limit).skip(offset);

    // Count the total number of reviews matching the filter
    const totalReviewsCount = await Reviewv3.countDocuments(filter);

    let totalRating = 0;
    let totalReviews = 0;
    for (const review of reviewsv3) {
      totalRating += parseInt(review.review_rating);
      totalReviews++;
    }

    let averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;

    // Fetch user details for users who have reviewed
    const userIds = reviews.map((review) => review.user_id);
    const users = await User.find({ _id: { $in: userIds } });

    const userMap = users.reduce((map, user) => {
      map[user._id] = user;
      return map;
    }, {});

    // Prepare the response
    const response = {
      show_review_data: reviews.map((review) => {
        const user = userMap[review.user_id];
        if (user) {
          return {
            ...review._doc,
            user_name: `${user.firstName} ${user.lastName}`,
            user_image: user.user_image,
            review_date: new Date(review.review_date).toLocaleString("en-US", {
              timeZone: "Asia/Kolkata",
            }),
          };
        } else {
          return {
            ...review._doc,
            user_name: "",
            user_image: "",
            review_date: new Date(review.review_date).toLocaleString("en-US", {
              timeZone: "Asia/Kolkata",
            }),
          };
        }
      }),
      show_total_rating: parseFloat(averageRating.toFixed(1)),
      total_reviews_count: totalReviewsCount,
    };

    return response;
  } catch (error) {
    console.error("Error in getReviewByItem:", error);
    throw error;
  }
};

// for episode

// const getReviewByEpisode = async (episode_id, limit, offset) => {
//   try {
//     const filter = { episode_id: episode_id };

//     // Fetch reviews with populated user and comment details
//     const reviews = await Reviewv3.find(filter)
//       .limit(limit)
//       .skip(offset)
//       .populate({
//         path: "user_id",
//         select: "firstName lastName user_image",
//         model: "User",
//       })
//       .populate({
//         path: "comments.user_id",
//         select: "firstName lastName user_image",
//         model: "User",
//       });

//     const totalReviewsCount = await Reviewv3.countDocuments(filter);

//     let totalRating = 0;
//     let totalReviews = 0;
//     let totalLikes = 0;
//     let totalCommentsCount = 0;
//     let totalCommentLikes = 0;

//     for (const review of reviews) {
//       totalRating += parseInt(review.review_rating);
//       totalReviews++;
//       totalLikes += review.likes.length;
//       totalCommentsCount += review.comments.length;

//       // Sort comments by comment_date in descending order
//       review.comments.sort(
//         (a, b) => new Date(b.comment_date) - new Date(a.comment_date)
//       );

//       for (const comment of review.comments) {
//         totalCommentLikes += comment.likes.length;
//       }
//     }

//     let averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;

//     const response = {
//       show_review_data: reviews.map((review) => {
//         return {
//           _id: review._id,
//           review_text: review.review_text,
//           review_rating: review.review_rating,
//           show_id: review.show_id,
//           episode_id: review.episode_id,
//           user_id: review.user_id._id,
//           likes: review.likes,
//           review_date: review.review_date,
//           user_name: review.user_id
//             ? `${review.user_id.firstName} ${review.user_id.lastName}`
//             : "",
//           user_image: review.user_id ? review.user_id.user_image : "",
//           comments: review.comments.map((comment) => ({
//             _id: comment._id,
//             comment_text: comment.comment_text,
//             comment_date: comment.comment_date,
//             likes: comment.likes,
//             user_id: comment.user_id._id,
//             user_name: comment.user_id
//               ? `${comment.user_id.firstName} ${comment.user_id.lastName}`
//               : "",
//             user_image: comment.user_id ? comment.user_id.user_image : "",
//           })),
//         };
//       }),
//       episode_total_rating: parseFloat(averageRating.toFixed(1)),
//       total_likes_count: totalLikes + totalCommentLikes,
//       total_comment_count: totalCommentsCount + totalReviewsCount,
//       total_review_count: totalReviewsCount,
//       total_reply_count: totalCommentsCount,
//     };

//     return response;
//   } catch (error) {
//     console.error("Error in getReviewByEpisode:", error);
//     throw error;
//   }
// };

const getReviewByEpisode = async (episode_id, limit, offset) => {
  try {
    const filter = { episode_id: episode_id };

    // Fetch reviews with populated user and comment details
    const reviews = await Reviewv3.find(filter)
      .sort({ review_date: -1 })
      .limit(limit)
      .skip(offset)
      .populate({
        path: "user_id",
        select: "firstName lastName user_image",
        model: "User",
      })
      .populate({
        path: "comments.user_id",
        select: "firstName lastName user_image",
        model: "User",
      });

    const totalReviewsCount = await Reviewv3.countDocuments(filter);

    let totalRating = 0;
    let totalReviews = 0;
    let totalLikes = 0;
    let totalCommentsCount = 0;
    let totalCommentLikes = 0;

    for (const review of reviews) {
      totalRating += parseInt(review.review_rating);
      totalReviews++;
      totalLikes += review.likes.length;
      totalCommentsCount += review.comments.length;

      // Sort comments by comment_date in descending order
      review.comments.sort(
        (a, b) => new Date(b.comment_date) - new Date(a.comment_date)
      );

      for (const comment of review.comments) {
        totalCommentLikes += comment.likes.length;
      }
    }

    let averageRating = totalReviews > 0 ? totalRating / totalReviews : 0;

    const response = {
      show_review_data: reviews.map((review) => {
        return {
          _id: review._id,
          review_text: review.review_text,
          review_rating: review.review_rating,
          show_id: review.show_id,
          episode_id: review.episode_id,
          user_id: review.user_id._id,
          likes: review.likes,
          review_date: review.review_date,
          user_name: review.user_id
            ? `${review.user_id.firstName} ${review.user_id.lastName}`
            : "",
          user_image: review.user_id ? review.user_id.user_image : "",
          comments: review.comments.map((comment) => ({
            _id: comment._id,
            comment_text: comment.comment_text,
            comment_date: comment.comment_date,
            likes: comment.likes,
            user_id: comment.user_id._id,
            user_name: comment.user_id
              ? `${comment.user_id.firstName} ${comment.user_id.lastName}`
              : "",
            user_image: comment.user_id ? comment.user_id.user_image : "",
          })),
        };
      }),
      episode_total_rating: parseFloat(averageRating.toFixed(1)),
      total_likes_count: totalLikes + totalCommentLikes,
      total_comment_count: totalCommentsCount + totalReviewsCount,
      total_review_count: totalReviewsCount,
      total_reply_count: totalCommentsCount,
    };

    return response;
  } catch (error) {
    console.error("Error in getReviewByEpisode:", error);
    throw error;
  }
};

const getReviewByUser = async (user_id) => {
  try {
    // Construct a filter object with the user_id field
    const filter = { user_id: user_id };

    // Use the filter object to find reviews
    return await Reviewv3.find(filter);
  } catch (error) {
    throw error;
  }
};

const getAllReviews = async () => {
  try {
    const reviews = await Reviewv3.find();

    const likes = await Like.find();

    const reviewsWithLikes = reviews.map((review) => {
      const reviewLikes = likes.filter(
        (like) => like.review_id.toString() === review._id.toString()
      );

      const mappedLikes = reviewLikes.map((like) => ({
        user_id: like.user_id.toString(),
        is_liked: like.is_liked,
      }));

      const likeCount = reviewLikes.filter((like) => like.is_liked).length;

      return {
        ...review.toObject(),
        review_likes: mappedLikes,
        like_count: likeCount,
      };
    });

    return reviewsWithLikes;
  } catch (error) {
    throw error;
  }
};

const updateReview = async (reviewId, updateData) => {
  try {
    return await Reviewv3.findByIdAndUpdate(reviewId, updateData, {
      new: true,
    });
  } catch (error) {
    throw error;
  }
};

const deleteReview = async (reviewId) => {
  try {
    return await Reviewv3.findByIdAndDelete(reviewId);
  } catch (error) {
    throw error;
  }
};

// add like to show-episode

const toggleLikeReview = async (reviewId, userId) => {
  try {
    const review = await Reviewv3.findById(reviewId);

    if (!review) {
      throw new Error("Review not found");
    }

    const hasLiked = review.likes.includes(userId);

    if (hasLiked) {
      // Unlike the review
      review.likes.pull(userId);
    } else {
      // Like the review
      review.likes.push(userId);
    }

    await review.save();
    const is_liked = !hasLiked;
    return { is_liked };
  } catch (error) {
    throw error;
  }
};

// Add other data access functions as needed
// const addComment = async (reviewId, commentData) => {
//   try {
//     const review = await Reviewv3.findById(reviewId);
//     if (review) {
//       review.comments.push(commentData);
//        await review.save();
//        return   review.comments
//     }
//     throw new Error("Review not found");
//   } catch (error) {
//     throw error;
//   }
// };

const addComment = async (reviewId, commentData) => {
  try {
    const review = await Reviewv3.findById(reviewId);
    if (review) {
      review.comments.push(commentData);
      await review.save();

      const newComment = review.comments[review.comments.length - 1];
      const userIds = [newComment.user_id.toString()];

      const users = await User.find({ _id: { $in: userIds } }).select(
        "firstName lastName user_image"
      );

      const userMap = users.reduce((map, user) => {
        map[user._id.toString()] = {
          user_name: `${user.firstName} ${user.lastName}`,
          user_image: user.user_image,
        };
        return map;
      }, {});

      const newCommentWithUserDetails = {
        ...newComment.toObject(),
        user_name: userMap[newComment.user_id.toString()].user_name,
        user_image: userMap[newComment.user_id.toString()].user_image,
        comment_date_millis: new Date(newComment.comment_date).getTime(),
      };

      return newCommentWithUserDetails;
    }
    throw new Error("Review not found");
  } catch (error) {
    throw error;
  }
};

// const addComment = async (reviewId, commentData) => {
//   try {
//     const review = await Reviewv3.findById(reviewId);
//     if (review) {
//       review.comments.push(commentData);
//       await review.save();

//       const userIds = [
//         ...new Set(
//           review.comments.map((comment) => comment.user_id.toString())
//         ),
//       ];

//       const users = await User.find({ _id: { $in: userIds } }).select(
//         "firstName lastName user_image"
//       );

//       const userMap = users.reduce((map, user) => {
//         map[user._id.toString()] = {
//           user_name: `${user.firstName} ${user.lastName}`,
//           user_image: user.user_image,
//         };
//         return map;
//       }, {});

//       const commentsWithUserDetails = review.comments.map((comment) => ({
//         ...comment.toObject(),
//         user_name: userMap[comment.user_id.toString()].user_name,
//         user_image: userMap[comment.user_id.toString()].user_image,
//         comment_date_millis: new Date(comment.comment_date).getTime(),
//       }));

//       return commentsWithUserDetails;
//     }
//     throw new Error("Review not found");
//   } catch (error) {
//     throw error;
//   }
// };

// get comment by id and like count
const getCommentById = async (reviewId, commentId) => {
  try {
    return await Reviewv3.findOne(
      { _id: reviewId, "comments._id": commentId },
      { "comments.$": 1 }
    );
  } catch (error) {
    throw error;
  }
};

const editComment = async (reviewId, commentId, commentData) => {
  try {
    const review = await Reviewv3.findOneAndUpdate(
      { _id: reviewId, "comments._id": commentId },
      {
        $set: {
          "comments.$.comment_text": commentData.comment_text,
          "comments.$.comment_date": new Date(),
        },
      },
      { new: true }
    );

    return review;
  } catch (error) {
    throw error;
  }
};

const deleteComment = async (reviewId, commentId) => {
  try {
    const review = await Reviewv3.findOneAndUpdate(
      { _id: reviewId },
      { $pull: { comments: { _id: commentId } } },
      { new: true }
    );

    return review;
  } catch (error) {
    throw error;
  }
};

const likeComment = async (reviewId, commentId, userId) => {
  try {
    const review = await Reviewv3.findById(reviewId);
    if (review) {
      const comment = review.comments.id(commentId);
      if (comment) {
        let isLiked = false;
        if (!comment.likes.includes(userId)) {
          comment.likes.push(userId);
          isLiked = true;
        } else {
          comment.likes.pull(userId);
          isLiked = false;
        }
        await review.save();

        return {
          is_liked: isLiked,
        };
      }
      throw new Error("Comment not found");
    }
    throw new Error("Review not found");
  } catch (error) {
    throw error;
  }
};

// const likeComment = async (reviewId, commentId, userId) => {
//   try {
//     const review = await Reviewv3.findById(reviewId);
//     if (review) {
//       const comment = review.comments.id(commentId);
//       if (comment) {
//         if (!comment.likes.includes(userId)) {
//           comment.likes.push(userId);
//         } else {
//           comment.likes.pull(userId);
//         }
//         await review.save();
//         return comment;
//       }
//       throw new Error("Comment not found");
//     }
//     throw new Error("Review not found");
//   } catch (error) {
//     throw error;
//   }
// };

const checkReviewExists = async (show_id, user_id) => {
  try {
    const review = await Reviewv3.findOne({
      show_id: show_id,
      user_id: user_id,
      $or: [{ episode_id: { $exists: false } }, { episode_id: null }],
    });
    return review;
  } catch (err) {
    throw new Error(err.message);
  }
};

// get review by id and user details
const reviewById = async (reviewId) => {
  try {
    const review = await Reviewv3.findById(reviewId)
      .select("-comments")
      .populate({
        path: "user_id",
        select: "firstName lastName user_image",
        model: "User",
      });

    if (review) {
      const user_name = `${review.user_id.firstName} ${review.user_id.lastName}`;
      const { user_id, ...reviewWithoutUserId } = review._doc;

      return {
        ...reviewWithoutUserId,
        user_id: review.user_id._id,
        user_name,
        user_image: review.user_id.user_image,
      };
    } else {
      return null;
    }
  } catch (error) {
    throw error;
  }
};

const reviewReplyById = async (reviewId, limit, offset) => {
  try {
    const review = await Reviewv3.findById(reviewId).populate({
      path: "comments.user_id",
      select: "firstName lastName user_image",
      model: "User",
    });

    if (review && review.comments) {
      // Get total count of comments
      const reply_count = review.comments.length;

      // Apply pagination
      const paginatedComments = review.comments
        .slice(offset, offset + limit)
        .map((comment) => {
          const user = comment.user_id;
          const user_name = `${user.firstName} ${user.lastName}`;

          const { user_id, ...rest } = comment._doc;

          return {
            ...rest,
            user_id: user._id,
            user_name,
            user_image: user.user_image,
          };
        });

      // Return both the comments and the reply_count
      return { reply_count, comments: paginatedComments };
    } else {
      // No comments found
      return { reply_count: 0, comments: [] };
    }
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
  checkReviewExists,
  reviewById,
  reviewReplyById,
};
