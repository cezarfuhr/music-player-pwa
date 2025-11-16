import { Request, Response } from 'express';
import storageService from '../services/storageService';
import { CreatePlaylistDto, UpdatePlaylistDto, ApiResponse, Playlist } from '../types';
import { AppError } from '../middleware/errorHandler';

export const createPlaylist = async (req: Request, res: Response) => {
  const playlistData: CreatePlaylistDto = req.body;

  const playlist = storageService.createPlaylist(playlistData);

  const response: ApiResponse<Playlist> = {
    success: true,
    data: playlist,
    message: 'Playlist created successfully'
  };

  res.status(201).json(response);
};

export const getPlaylist = async (req: Request, res: Response) => {
  const { id } = req.params;
  const playlist = storageService.getPlaylist(id);

  if (!playlist) {
    throw new AppError('Playlist not found', 404);
  }

  const response: ApiResponse<Playlist> = {
    success: true,
    data: playlist
  };

  res.json(response);
};

export const getAllPlaylists = async (req: Request, res: Response) => {
  const playlists = storageService.getAllPlaylists();

  const response: ApiResponse<Playlist[]> = {
    success: true,
    data: playlists
  };

  res.json(response);
};

export const updatePlaylist = async (req: Request, res: Response) => {
  const { id } = req.params;
  const updates: UpdatePlaylistDto = req.body;

  const playlist = storageService.updatePlaylist(id, updates);

  if (!playlist) {
    throw new AppError('Playlist not found', 404);
  }

  const response: ApiResponse<Playlist> = {
    success: true,
    data: playlist,
    message: 'Playlist updated successfully'
  };

  res.json(response);
};

export const deletePlaylist = async (req: Request, res: Response) => {
  const { id } = req.params;
  const deleted = storageService.deletePlaylist(id);

  if (!deleted) {
    throw new AppError('Playlist not found', 404);
  }

  const response: ApiResponse<null> = {
    success: true,
    message: 'Playlist deleted successfully'
  };

  res.json(response);
};

export const addSongToPlaylist = async (req: Request, res: Response) => {
  const { id, songId } = req.params;
  const playlist = storageService.addSongToPlaylist(id, songId);

  if (!playlist) {
    throw new AppError('Playlist or song not found', 404);
  }

  const response: ApiResponse<Playlist> = {
    success: true,
    data: playlist,
    message: 'Song added to playlist successfully'
  };

  res.json(response);
};

export const removeSongFromPlaylist = async (req: Request, res: Response) => {
  const { id, songId } = req.params;
  const playlist = storageService.removeSongFromPlaylist(id, songId);

  if (!playlist) {
    throw new AppError('Playlist not found', 404);
  }

  const response: ApiResponse<Playlist> = {
    success: true,
    data: playlist,
    message: 'Song removed from playlist successfully'
  };

  res.json(response);
};
