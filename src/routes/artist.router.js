const express = require('express');
const router = express.Router();
const ArtistController = require('../controllers/artist.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', ArtistController.addArtist);
router.get('/:artistId', ArtistController.getArtistById);
router.get('/', ArtistController.getAllArtists);
router.put('/:artistId', ArtistController.updateArtist);
router.delete('/:artistId', ArtistController.deleteArtist);

// Add other routes as needed

module.exports = router;
