const express = require('express');
const router = express.Router();
const PlaylistController = require('../controllers/playlist.controller');
const {checkDeviceToken} = require('../middlewares/tokenAuth.middlewares');
router.use(checkDeviceToken);

router.delete('/deleteEpisodes', PlaylistController.deleteEpisodes);
router.post('/', PlaylistController.addPlaylist);
router.get('/:playlistId', PlaylistController.getPlaylistById);

router.get('/user/:user_id', PlaylistController.getPlaylistByUserv2);
router.get('/playlistByUser/:user_id', PlaylistController.getPlaylistByUsers2);
router.get('/getPlaylistEpisode/:user_id/:playId', PlaylistController.getPlaylistEpisode);

router.get('/v2/user/:user_id', PlaylistController.getPlaylistByUser);
router.get('/playlistByUserPlayId/:user_id/:playId', PlaylistController.getPlaylistByUserPlayId);

router.get('/', PlaylistController.getAllPlaylists);
router.put('/:playlistId', PlaylistController.updatePlaylist);
router.put('/:playlistId', PlaylistController.updateEpisodes);
router.delete('/:playlistId', PlaylistController.deletePlaylist);
router.get('/favouritePlaylist/:user_id/:show_id', PlaylistController.favouritePlaylist);

router.post('/addEpisodes', PlaylistController.addEpisodes);
router.put('/updatePlaylist/:playlist_id', PlaylistController.updatePlaylists);


module.exports = router;
