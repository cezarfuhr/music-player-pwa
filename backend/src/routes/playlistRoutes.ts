import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';
import { validate, playlistSchema, updatePlaylistSchema } from '../middleware/validation';
import * as playlistController from '../controllers/playlistController';

const router = Router();

router.post('/', validate(playlistSchema), asyncHandler(playlistController.createPlaylist));
router.get('/', asyncHandler(playlistController.getAllPlaylists));
router.get('/:id', asyncHandler(playlistController.getPlaylist));
router.put('/:id', validate(updatePlaylistSchema), asyncHandler(playlistController.updatePlaylist));
router.delete('/:id', asyncHandler(playlistController.deletePlaylist));
router.post('/:id/songs/:songId', asyncHandler(playlistController.addSongToPlaylist));
router.delete('/:id/songs/:songId', asyncHandler(playlistController.removeSongFromPlaylist));

export default router;
