import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Song, Playlist } from '../types';

interface MusicDB extends DBSchema {
  songs: {
    key: string;
    value: Song;
    indexes: { 'by-artist': string; 'by-album': string };
  };
  playlists: {
    key: string;
    value: Playlist;
  };
  audioFiles: {
    key: string;
    value: {
      id: string;
      blob: Blob;
      createdAt: Date;
    };
  };
}

class DBService {
  private db: IDBPDatabase<MusicDB> | null = null;
  private readonly DB_NAME = 'music-player-db';
  private readonly DB_VERSION = 1;

  async init() {
    this.db = await openDB<MusicDB>(this.DB_NAME, this.DB_VERSION, {
      upgrade(db) {
        // Songs store
        if (!db.objectStoreNames.contains('songs')) {
          const songStore = db.createObjectStore('songs', { keyPath: 'id' });
          songStore.createIndex('by-artist', 'artist');
          songStore.createIndex('by-album', 'album');
        }

        // Playlists store
        if (!db.objectStoreNames.contains('playlists')) {
          db.createObjectStore('playlists', { keyPath: 'id' });
        }

        // Audio files store
        if (!db.objectStoreNames.contains('audioFiles')) {
          db.createObjectStore('audioFiles', { keyPath: 'id' });
        }
      },
    });
  }

  // Song operations
  async saveSong(song: Song): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.put('songs', song);
  }

  async getSong(id: string): Promise<Song | undefined> {
    if (!this.db) await this.init();
    return this.db!.get('songs', id);
  }

  async getAllSongs(): Promise<Song[]> {
    if (!this.db) await this.init();
    return this.db!.getAll('songs');
  }

  async deleteSong(id: string): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.delete('songs', id);
  }

  async syncSongs(songs: Song[]): Promise<void> {
    if (!this.db) await this.init();
    const tx = this.db!.transaction('songs', 'readwrite');
    await Promise.all(songs.map((song) => tx.store.put(song)));
    await tx.done;
  }

  // Playlist operations
  async savePlaylist(playlist: Playlist): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.put('playlists', playlist);
  }

  async getPlaylist(id: string): Promise<Playlist | undefined> {
    if (!this.db) await this.init();
    return this.db!.get('playlists', id);
  }

  async getAllPlaylists(): Promise<Playlist[]> {
    if (!this.db) await this.init();
    return this.db!.getAll('playlists');
  }

  async deletePlaylist(id: string): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.delete('playlists', id);
  }

  // Audio file operations (for offline playback)
  async saveAudioFile(id: string, blob: Blob): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.put('audioFiles', {
      id,
      blob,
      createdAt: new Date(),
    });
  }

  async getAudioFile(id: string): Promise<Blob | undefined> {
    if (!this.db) await this.init();
    const record = await this.db!.get('audioFiles', id);
    return record?.blob;
  }

  async deleteAudioFile(id: string): Promise<void> {
    if (!this.db) await this.init();
    await this.db!.delete('audioFiles', id);
  }

  async clearAll(): Promise<void> {
    if (!this.db) await this.init();
    const tx = this.db!.transaction(['songs', 'playlists', 'audioFiles'], 'readwrite');
    await Promise.all([
      tx.objectStore('songs').clear(),
      tx.objectStore('playlists').clear(),
      tx.objectStore('audioFiles').clear(),
    ]);
    await tx.done;
  }
}

export default new DBService();
