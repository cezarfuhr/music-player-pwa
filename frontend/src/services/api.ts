import { Song, Playlist, ApiResponse } from '../types';

const API_URL = import.meta.env.VITE_API_URL || '/api';

class ApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
          'Content-Type': 'application/json',
          ...options?.headers,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // Song endpoints
  async getSongs(): Promise<Song[]> {
    const response = await this.request<Song[]>('/songs');
    return response.data || [];
  }

  async getSong(id: string): Promise<Song> {
    const response = await this.request<Song>(`/songs/${id}`);
    if (!response.data) throw new Error('Song not found');
    return response.data;
  }

  async createSong(formData: FormData): Promise<Song> {
    const response = await fetch(`${API_URL}/songs`, {
      method: 'POST',
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error);
    return data.data;
  }

  async updateSong(id: string, updates: Partial<Song>): Promise<Song> {
    const response = await this.request<Song>(`/songs/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    if (!response.data) throw new Error('Update failed');
    return response.data;
  }

  async deleteSong(id: string): Promise<void> {
    await this.request(`/songs/${id}`, { method: 'DELETE' });
  }

  // Playlist endpoints
  async getPlaylists(): Promise<Playlist[]> {
    const response = await this.request<Playlist[]>('/playlists');
    return response.data || [];
  }

  async getPlaylist(id: string): Promise<Playlist> {
    const response = await this.request<Playlist>(`/playlists/${id}`);
    if (!response.data) throw new Error('Playlist not found');
    return response.data;
  }

  async createPlaylist(data: Partial<Playlist>): Promise<Playlist> {
    const response = await this.request<Playlist>('/playlists', {
      method: 'POST',
      body: JSON.stringify(data),
    });
    if (!response.data) throw new Error('Create failed');
    return response.data;
  }

  async updatePlaylist(id: string, updates: Partial<Playlist>): Promise<Playlist> {
    const response = await this.request<Playlist>(`/playlists/${id}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    if (!response.data) throw new Error('Update failed');
    return response.data;
  }

  async deletePlaylist(id: string): Promise<void> {
    await this.request(`/playlists/${id}`, { method: 'DELETE' });
  }

  async addSongToPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    const response = await this.request<Playlist>(
      `/playlists/${playlistId}/songs/${songId}`,
      { method: 'POST' }
    );
    if (!response.data) throw new Error('Add failed');
    return response.data;
  }

  async removeSongFromPlaylist(playlistId: string, songId: string): Promise<Playlist> {
    const response = await this.request<Playlist>(
      `/playlists/${playlistId}/songs/${songId}`,
      { method: 'DELETE' }
    );
    if (!response.data) throw new Error('Remove failed');
    return response.data;
  }
}

export default new ApiService();
