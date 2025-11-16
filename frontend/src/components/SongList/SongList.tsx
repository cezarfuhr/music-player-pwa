import React, { useState, useEffect } from 'react';
import { Song } from '../../types';
import { usePlayerStore } from '../../store/usePlayerStore';
import { useOfflineSync } from '../../hooks/useOfflineSync';
import { formatDuration } from '../../utils/helpers';
import './SongList.css';

export const SongList: React.FC = () => {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { playSong, currentSong } = usePlayerStore();
  const { getSongs, isOnline } = useOfflineSync();

  useEffect(() => {
    loadSongs();
  }, []);

  const loadSongs = async () => {
    try {
      setLoading(true);
      const data = await getSongs();
      setSongs(data);
    } catch (error) {
      console.error('Failed to load songs:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSongs = songs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchTerm.toLowerCase()) ||
      song.album?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSongClick = (song: Song) => {
    playSong(song, songs);
  };

  if (loading) {
    return <div className="song-list-loading">Loading songs...</div>;
  }

  return (
    <div className="song-list">
      <div className="song-list-header">
        <h2>Songs</h2>
        <div className="offline-indicator">
          {isOnline ? '🟢 Online' : '🔴 Offline'}
        </div>
      </div>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search songs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="songs-container">
        {filteredSongs.length === 0 ? (
          <p className="no-songs">No songs found</p>
        ) : (
          <table className="songs-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Artist</th>
                <th>Album</th>
                <th>Duration</th>
              </tr>
            </thead>
            <tbody>
              {filteredSongs.map((song, index) => (
                <tr
                  key={song.id}
                  className={currentSong?.id === song.id ? 'active' : ''}
                  onClick={() => handleSongClick(song)}
                >
                  <td>{index + 1}</td>
                  <td className="song-title-cell">
                    <div className="song-title-wrapper">
                      {currentSong?.id === song.id && <span className="playing-icon">🎵</span>}
                      {song.title}
                    </div>
                  </td>
                  <td>{song.artist}</td>
                  <td>{song.album || '-'}</td>
                  <td>{formatDuration(song.duration)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
