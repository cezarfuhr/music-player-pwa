import React from 'react';
import { usePlayerStore } from '../../store/usePlayerStore';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { formatTime } from '../../utils/helpers';
import './Player.css';

export const Player: React.FC = () => {
  useAudioPlayer();

  const {
    currentSong,
    isPlaying,
    volume,
    currentTime,
    duration,
    repeat,
    shuffle,
    setIsPlaying,
    setVolume,
    setRepeat,
    toggleShuffle,
    playNext,
    playPrevious,
  } = usePlayerStore();

  const { seek } = useAudioPlayer();

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    seek(time);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
  };

  const cycleRepeat = () => {
    const modes: Array<'none' | 'one' | 'all'> = ['none', 'one', 'all'];
    const currentIndex = modes.indexOf(repeat);
    const nextIndex = (currentIndex + 1) % modes.length;
    setRepeat(modes[nextIndex]);
  };

  if (!currentSong) {
    return (
      <div className="player player-empty">
        <p>No song playing</p>
      </div>
    );
  }

  return (
    <div className="player">
      <div className="player-info">
        <div className="song-cover">
          {currentSong.coverUrl ? (
            <img src={currentSong.coverUrl} alt={currentSong.title} />
          ) : (
            <div className="cover-placeholder">🎵</div>
          )}
        </div>
        <div className="song-details">
          <h3 className="song-title">{currentSong.title}</h3>
          <p className="song-artist">{currentSong.artist}</p>
        </div>
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button
            className={`control-btn ${shuffle ? 'active' : ''}`}
            onClick={toggleShuffle}
            title="Shuffle"
          >
            🔀
          </button>
          <button className="control-btn" onClick={playPrevious} title="Previous">
            ⏮
          </button>
          <button className="control-btn play-btn" onClick={togglePlay}>
            {isPlaying ? '⏸' : '▶️'}
          </button>
          <button className="control-btn" onClick={playNext} title="Next">
            ⏭
          </button>
          <button
            className={`control-btn ${repeat !== 'none' ? 'active' : ''}`}
            onClick={cycleRepeat}
            title={`Repeat: ${repeat}`}
          >
            {repeat === 'one' ? '🔂' : '🔁'}
          </button>
        </div>

        <div className="progress-bar">
          <span className="time">{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration || 0}
            value={currentTime}
            onChange={handleSeek}
            className="seek-bar"
          />
          <span className="time">{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <span>🔊</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolumeChange}
          className="volume-bar"
        />
      </div>
    </div>
  );
};
