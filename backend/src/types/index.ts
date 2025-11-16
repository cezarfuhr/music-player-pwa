export interface Song {
  id: string;
  title: string;
  artist: string;
  album?: string;
  duration: number;
  fileUrl: string;
  coverUrl?: string;
  genre?: string;
  year?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  songs: string[];
  coverUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateSongDto {
  title: string;
  artist: string;
  album?: string;
  duration: number;
  genre?: string;
  year?: number;
}

export interface UpdateSongDto {
  title?: string;
  artist?: string;
  album?: string;
  duration?: number;
  genre?: string;
  year?: number;
}

export interface CreatePlaylistDto {
  name: string;
  description?: string;
  songs?: string[];
}

export interface UpdatePlaylistDto {
  name?: string;
  description?: string;
  songs?: string[];
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
