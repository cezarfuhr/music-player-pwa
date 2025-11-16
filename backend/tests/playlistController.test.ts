import request from 'supertest';
import { createApp } from '../src/config/app';

const app = createApp();

describe('Playlist Controller', () => {
  let playlistId: string;
  let songId: string;

  beforeAll(async () => {
    // Create a song for testing
    const songResponse = await request(app)
      .post('/api/songs')
      .send({
        title: 'Test Song for Playlist',
        artist: 'Test Artist',
        duration: 200
      });
    songId = songResponse.body.data.id;
  });

  describe('POST /api/playlists', () => {
    it('should create a new playlist', async () => {
      const playlistData = {
        name: 'Test Playlist',
        description: 'A test playlist',
        songs: []
      };

      const response = await request(app)
        .post('/api/playlists')
        .send(playlistData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.name).toBe(playlistData.name);

      playlistId = response.body.data.id;
    });

    it('should return 400 for invalid playlist data', async () => {
      const invalidData = {
        name: ''
      };

      const response = await request(app)
        .post('/api/playlists')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/playlists', () => {
    it('should get all playlists', async () => {
      const response = await request(app)
        .get('/api/playlists')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });
  });

  describe('GET /api/playlists/:id', () => {
    it('should get a playlist by id', async () => {
      const response = await request(app)
        .get(`/api/playlists/${playlistId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(playlistId);
    });

    it('should return 404 for non-existent playlist', async () => {
      const response = await request(app)
        .get('/api/playlists/non-existent-id')
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /api/playlists/:id/songs/:songId', () => {
    it('should add a song to playlist', async () => {
      const response = await request(app)
        .post(`/api/playlists/${playlistId}/songs/${songId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.songs).toContain(songId);
    });
  });

  describe('DELETE /api/playlists/:id/songs/:songId', () => {
    it('should remove a song from playlist', async () => {
      const response = await request(app)
        .delete(`/api/playlists/${playlistId}/songs/${songId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.songs).not.toContain(songId);
    });
  });

  describe('PUT /api/playlists/:id', () => {
    it('should update a playlist', async () => {
      const updates = {
        name: 'Updated Playlist Name'
      };

      const response = await request(app)
        .put(`/api/playlists/${playlistId}`)
        .send(updates)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.name).toBe(updates.name);
    });
  });

  describe('DELETE /api/playlists/:id', () => {
    it('should delete a playlist', async () => {
      const response = await request(app)
        .delete(`/api/playlists/${playlistId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});
