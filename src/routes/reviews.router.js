const express = require('express');
const router = express.Router();
const ReviewsController = require('../controllers/reviews.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', ReviewsController.addReview);
router.get('/:reviewId', ReviewsController.getReviewById);
router.get('/show/:show_id', ReviewsController.getReviewByItem);
router.get('/user/:user_id', ReviewsController.getReviewByUser);
router.get('/', ReviewsController.getAllReviews);
router.get('/userlike/:user_id', ReviewsController.getAllReviewsAndLikesByUser);
router.put('/:reviewId', ReviewsController.updateReview);
router.delete('/:reviewId', ReviewsController.deleteReview);

// Add other routes as needed

module.exports = router;
