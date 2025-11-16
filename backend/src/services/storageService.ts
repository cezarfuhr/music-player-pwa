import { Song, Playlist } from '../types';
import { v4 as uuidv4 } from 'uuid';

// In-memory storage (can be replaced with database)
class StorageService {
  private songs: Map<string, Song> = new Map();
  private playlists: Map<string, Playlist> = new Map();

  // Song operations
  createSong(songData: Omit<Song, 'id' | 'createdAt' | 'updatedAt'>): Song {
    const song: Song = {
      ...songData,
      id: uuidv4(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.songs.set(song.id, song);
    return song;
  }

  getSong(id: string): Song | undefined {
    return this.songs.get(id);
  }

  getAllSongs(): Song[] {
    return Array.from(this.songs.values());
  }

  updateSong(id: string, updates: Partial<Song>): Song | undefined {
    const song = this.songs.get(id);
    if (!song) return undefined;

    const updatedSong = {
      ...song,
      ...updates,
      id: song.id,
      createdAt: song.createdAt,
      updatedAt: new Date()
    };
    this.songs.set(id, updatedSong);
    return updatedSong;
  }

  deleteSong(id: string): boolean {
    return this.songs.delete(id);
  }

  // Playlist operations
  createPlaylist(playlistData: Omit<Playlist, 'id' | 'createdAt' | 'updatedAt'>): Playlist {
    const playlist: Playlist = {
      ...playlistData,
      id: uuidv4(),
      songs: playlistData.songs || [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.playlists.set(playlist.id, playlist);
    return playlist;
  }

  getPlaylist(id: string): Playlist | undefined {
    return this.playlists.get(id);
  }

  getAllPlaylists(): Playlist[] {
    return Array.from(this.playlists.values());
  }

  updatePlaylist(id: string, updates: Partial<Playlist>): Playlist | undefined {
    const playlist = this.playlists.get(id);
    if (!playlist) return undefined;

    const updatedPlaylist = {
      ...playlist,
      ...updates,
      id: playlist.id,
      createdAt: playlist.createdAt,
      updatedAt: new Date()
    };
    this.playlists.set(id, updatedPlaylist);
    return updatedPlaylist;
  }

  deletePlaylist(id: string): boolean {
    return this.playlists.delete(id);
  }

  addSongToPlaylist(playlistId: string, songId: string): Playlist | undefined {
    const playlist = this.playlists.get(playlistId);
    if (!playlist || !this.songs.has(songId)) return undefined;

    if (!playlist.songs.includes(songId)) {
      playlist.songs.push(songId);
      playlist.updatedAt = new Date();
      this.playlists.set(playlistId, playlist);
    }
    return playlist;
  }

  removeSongFromPlaylist(playlistId: string, songId: string): Playlist | undefined {
    const playlist = this.playlists.get(playlistId);
    if (!playlist) return undefined;

    playlist.songs = playlist.songs.filter(id => id !== songId);
    playlist.updatedAt = new Date();
    this.playlists.set(playlistId, playlist);
    return playlist;
  }
}

export default new StorageService();
