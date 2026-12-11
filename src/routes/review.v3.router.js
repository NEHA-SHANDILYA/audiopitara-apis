const express = require('express');
const router = express.Router();
const ReviewsController = require('../controllers/reviews.v3.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);



router.post('/', ReviewsController.addReview);
router.get('/:reviewId', ReviewsController.getReviewById);
router.get('/show/:show_id', ReviewsController.getReviewByItem);
router.get('/episode/:episode_id', ReviewsController.getReviewByEpisode);
router.get('/user/:user_id', ReviewsController.getReviewByUser);
router.get('/', ReviewsController.getAllReviews);
router.put('/:reviewId', ReviewsController.updateReview);
router.delete('/:reviewId', ReviewsController.deleteReview);
router.post('/likes/:reviewId', ReviewsController.toggleLikeReview);
router.get('/reviewById/:reviewId', ReviewsController.reviewById);
router.get('/reply/:reviewId', ReviewsController.reviewReplyById);

router.post('/check-review', ReviewsController.checkReview);


// Add other routes as needed
router.post('/:reviewId/comments', ReviewsController.addComment);
router.get('/:reviewId/comments/:commentId', ReviewsController.getCommentById);
router.put('/:reviewId/comments/:commentId', ReviewsController.editComment); 
router.delete('/:reviewId/comments/:commentId', ReviewsController.deleteComment); 
router.post('/:reviewId/comments/:commentId/like', ReviewsController.likeComment);



module.exports = router;
