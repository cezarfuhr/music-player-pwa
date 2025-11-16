import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import { asyncHandler } from '../middleware/errorHandler';
import { validate, songSchema, updateSongSchema } from '../middleware/validation';
import * as songController from '../controllers/songController';

const router = Router();

// Multer configuration for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, process.env.UPLOAD_PATH || './uploads');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage,
  limits: {
    fileSize: parseInt(process.env.MAX_FILE_SIZE || '52428800') // 50MB default
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/ogg'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only audio files are allowed.'));
    }
  }
});

router.post('/', upload.single('file'), validate(songSchema), asyncHandler(songController.createSong));
router.get('/', asyncHandler(songController.getAllSongs));
router.get('/:id', asyncHandler(songController.getSong));
router.put('/:id', validate(updateSongSchema), asyncHandler(songController.updateSong));
router.delete('/:id', asyncHandler(songController.deleteSong));

export default router;
