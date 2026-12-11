// router.js
const express = require('express');
const router = express.Router();
const controller = require('../controllers/favEpisode.controller');

// Create a new favorite episode entry
router.post('/', controller.createFavEpisode);

// Get a favorite episode by ID
router.get('/:id', controller.getFavEpisodeById);

// Get favorite episodes by user_id
router.get('/user/:userId', controller.getFavEpisodesByUserId);

// Delete a favorite episode by ID
router.delete('/:id', controller.deleteFavEpisodeById);
router.post('/checkFav', controller.checkFavEpisodesByUserId);

router.post('/deleteFavEpisode', controller.deleteFavEpisodeByUserIdAndEpisodeId);

module.exports = router;
