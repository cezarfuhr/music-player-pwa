import { Request, Response } from 'express';
import storageService from '../services/storageService';
import { CreateSongDto, UpdateSongDto, ApiResponse, Song } from '../types';
import { AppError } from '../middleware/errorHandler';

export const createSong = async (req: Request, res: Response) => {
  const songData: CreateSongDto = req.body;

  const fileUrl = req.file ? `/uploads/${req.file.filename}` : '';

  const song = storageService.createSong({
    ...songData,
    fileUrl
  });

  const response: ApiResponse<Song> = {
    success: true,
    data: song,
    message: 'Song created successfully'
  };

  res.status(201).json(response);
};

export const getSong = async (req: Request, res: Response) => {
  const { id } = req.params;
  const song = storageService.getSong(id);

  if (!song) {
    throw new AppError('Song not found', 404);
  }

  const response: ApiResponse<Song> = {
    success: true,
    data: song
  };

  res.json(response);
};

export const getAllSongs = async (req: Request, res: Response) => {
  const songs = storageService.getAllSongs();

  const response: ApiResponse<Song[]> = {
    success: true,
    data: songs
  };

  res.json(response);
};

export const updateSong = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates: UpdateSongDto = req.body;

  const song = storageService.updateSong(id, updates);

  if (!song) {
    throw new AppError('Song not found', 404);
  }

  const response: ApiResponse<Song> = {
    success: true,
    data: song,
    message: 'Song updated successfully'
  };

  res.json(response);
};

export const deleteSong = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = storageService.deleteSong(id);

  if (!deleted) {
    throw new AppError('Song not found', 404);
  }

  const response: ApiResponse<null> = {
    success: true,
    message: 'Song deleted successfully'
  };

  res.json(response);
};
