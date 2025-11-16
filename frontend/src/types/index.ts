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

export interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playlist: Song[];
  currentIndex: number;
  repeat: 'none' | 'one' | 'all';
  shuffle: boolean;
}

export interface EqualizerBand {
  frequency: number;
  gain: number;
}

export interface EqualizerState {
  enabled: boolean;
  bands: EqualizerBand[];
  preset: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
