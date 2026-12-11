const express = require('express');
const router = express.Router();
const GenreController = require('../controllers/genre.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.post('/', GenreController.addGenre);
router.get('/:genreId', GenreController.getGenreById);
router.get('/', GenreController.getAllGenres);
router.put('/:genreId', GenreController.updateGenre);
router.delete('/:genreId', GenreController.deleteGenre);

module.exports = router;
