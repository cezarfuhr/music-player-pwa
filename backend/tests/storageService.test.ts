import storageService from '../src/services/storageService';

describe('StorageService', () => {
  describe('Song operations', () => {
    let songId: string;

    it('should create a song', () => {
      const songData = {
        title: 'Test Song',
        artist: 'Test Artist',
        duration: 180,
        fileUrl: '/uploads/test.mp3'
      };

      const song = storageService.createSong(songData);

      expect(song).toHaveProperty('id');
      expect(song.title).toBe(songData.title);
      expect(song.artist).toBe(songData.artist);
      expect(song).toHaveProperty('createdAt');
      expect(song).toHaveProperty('updatedAt');

      songId = song.id;
    });

    it('should get a song by id', () => {
      const song = storageService.getSong(songId);

      expect(song).toBeDefined();
      expect(song?.id).toBe(songId);
    });

    it('should get all songs', () => {
      const songs = storageService.getAllSongs();

      expect(Array.isArray(songs)).toBe(true);
      expect(songs.length).toBeGreaterThan(0);
    });

    it('should update a song', () => {
      const updates = { title: 'Updated Title' };
      const updatedSong = storageService.updateSong(songId, updates);

      expect(updatedSong).toBeDefined();
      expect(updatedSong?.title).toBe(updates.title);
    });

    it('should delete a song', () => {
      const deleted = storageService.deleteSong(songId);

      expect(deleted).toBe(true);
      expect(storageService.getSong(songId)).toBeUndefined();
    });
  });

  describe('Playlist operations', () => {
    let playlistId: string;
    let songId: string;

    beforeEach(() => {
      const song = storageService.createSong({
        title: 'Test Song',
        artist: 'Test Artist',
        duration: 180,
        fileUrl: '/test.mp3'
      });
      songId = song.id;
    });

    it('should create a playlist', () => {
      const playlistData = {
        name: 'Test Playlist',
        description: 'A test playlist',
        songs: []
      };

      const playlist = storageService.createPlaylist(playlistData);

      expect(playlist).toHaveProperty('id');
      expect(playlist.name).toBe(playlistData.name);
      expect(Array.isArray(playlist.songs)).toBe(true);

      playlistId = playlist.id;
    });

    it('should add song to playlist', () => {
      const playlist = storageService.addSongToPlaylist(playlistId, songId);

      expect(playlist).toBeDefined();
      expect(playlist?.songs).toContain(songId);
    });

    it('should remove song from playlist', () => {
      storageService.addSongToPlaylist(playlistId, songId);
      const playlist = storageService.removeSongFromPlaylist(playlistId, songId);

      expect(playlist).toBeDefined();
      expect(playlist?.songs).not.toContain(songId);
    });

    it('should update a playlist', () => {
      const updates = { name: 'Updated Playlist' };
      const updatedPlaylist = storageService.updatePlaylist(playlistId, updates);

      expect(updatedPlaylist).toBeDefined();
      expect(updatedPlaylist?.name).toBe(updates.name);
    });

    it('should delete a playlist', () => {
      const deleted = storageService.deletePlaylist(playlistId);

      expect(deleted).toBe(true);
      expect(storageService.getPlaylist(playlistId)).toBeUndefined();
    });
  });
});
