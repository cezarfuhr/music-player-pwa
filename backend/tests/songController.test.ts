import request from 'supertest';
import { createApp } from '../src/config/app';

const app = createApp();

describe('Song Controller', () => {
  let songId: string;

  describe('POST /api/songs', () => {
    it('should create a new song', async () => {
      const songData = {
        title: 'Test Song',
        artist: 'Test Artist',
        album: 'Test Album',
        duration: 180,
        genre: 'Rock',
        year: 2023
      };

      const response = await request(app)
        .post('/api/songs')
        .send(songData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(songData.title);
      expect(response.body.data.artist).toBe(songData.artist);

      songId = response.body.data.id;
    });

    it('should return 400 for invalid song data', async () => {
      const invalidData = {
        title: '',
        artist: 'Test Artist'
      };

      const response = await request(app)
        .post('/api/songs')
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/songs', () => {
    it('should get all songs', async () => {
      const response = await request(app)
        .get('/api/songs')
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('GET /api/songs/:id', () => {
    it('should get a song by id', async () => {
      const response = await request(app)
        .get(`/api/songs/${songId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(songId);
    });

    it('should return 404 for non-existent song', async () => {
      const response = await request(app)
        .get('/api/songs/non-existent-id')
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('PUT /api/songs/:id', () => {
    it('should update a song', async () => {
      const updates = {
        title: 'Updated Title',
        artist: 'Updated Artist'
      };

      const response = await request(app)
        .put(`/api/songs/${songId}`)
        .send(updates)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updates.title);
      expect(response.body.data.artist).toBe(updates.artist);
    });

    it('should return 404 for non-existent song', async () => {
      const response = await request(app)
        .put('/api/songs/non-existent-id')
        .send({ title: 'Test' })
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });

  describe('DELETE /api/songs/:id', () => {
    it('should delete a song', async () => {
      const response = await request(app)
        .delete(`/api/songs/${songId}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });

    it('should return 404 when deleting non-existent song', async () => {
      const response = await request(app)
        .delete(`/api/songs/${songId}`)
        .expect(404);

      expect(response.body.success).toBe(false);
    });
  });
});
