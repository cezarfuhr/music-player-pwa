import { describe, it, expect, beforeEach, vi } from 'vitest';
import apiService from '../src/services/api';

global.fetch = vi.fn();

describe('API Service', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should fetch all songs', async () => {
    const mockSongs = [
      {
        id: '1',
        title: 'Test Song',
        artist: 'Test Artist',
        duration: 180,
        fileUrl: '/test.mp3',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: mockSongs }),
    });

    const songs = await apiService.getSongs();
    expect(songs).toEqual(mockSongs);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/songs'),
      expect.any(Object)
    );
  });

  it('should handle API errors', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ success: false, error: 'Not found' }),
    });

    await expect(apiService.getSongs()).rejects.toThrow();
  });

  it('should create a playlist', async () => {
    const newPlaylist = {
      name: 'My Playlist',
      description: 'Test playlist',
      songs: [],
    };

    const mockResponse = {
      id: '1',
      ...newPlaylist,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: mockResponse }),
    });

    const playlist = await apiService.createPlaylist(newPlaylist);
    expect(playlist).toEqual(mockResponse);
    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/playlists'),
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(newPlaylist),
      })
    );
  });

  it('should add song to playlist', async () => {
    const playlistId = 'playlist-1';
    const songId = 'song-1';

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        success: true,
        data: {
          id: playlistId,
          name: 'Test',
          songs: [songId],
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      }),
    });

    const playlist = await apiService.addSongToPlaylist(playlistId, songId);
    expect(playlist.songs).toContain(songId);
  });
});
