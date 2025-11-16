import { useState, useEffect } from 'react';
import dbService from '../services/dbService';
import apiService from '../services/api';
import { Song, Playlist } from '../types';

export const useOfflineSync = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [isSyncing, setIsSyncing] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const syncData = async () => {
    if (!isOnline) return;

    setIsSyncing(true);
    try {
      // Sync songs
      const songs = await apiService.getSongs();
      await dbService.syncSongs(songs);

      // Sync playlists
      const playlists = await apiService.getPlaylists();
      for (const playlist of playlists) {
        await dbService.savePlaylist(playlist);
      }
    } catch (error) {
      console.error('Sync failed:', error);
    } finally {
      setIsSyncing(false);
    }
  };

  const getSongs = async (): Promise<Song[]> => {
    if (isOnline) {
      try {
        return await apiService.getSongs();
      } catch (error) {
        console.warn('API failed, using offline data');
        return dbService.getAllSongs();
      }
    }
    return dbService.getAllSongs();
  };

  const getPlaylists = async (): Promise<Playlist[]> => {
    if (isOnline) {
      try {
        return await apiService.getPlaylists();
      } catch (error) {
        console.warn('API failed, using offline data');
        return dbService.getAllPlaylists();
      }
    }
    return dbService.getAllPlaylists();
  };

  return {
    isOnline,
    isSyncing,
    syncData,
    getSongs,
    getPlaylists,
  };
};
