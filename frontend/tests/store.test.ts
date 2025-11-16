import { describe, it, expect, beforeEach } from 'vitest';
import { usePlayerStore, useEqualizerStore } from '../src/store/usePlayerStore';
import { Song } from '../src/types';

describe('PlayerStore', () => {
  beforeEach(() => {
    usePlayerStore.setState({
      currentSong: null,
      isPlaying: false,
      volume: 0.7,
      currentTime: 0,
      duration: 0,
      playlist: [],
      currentIndex: -1,
      repeat: 'none',
      shuffle: false,
    });
  });

  it('should initialize with default state', () => {
    const state = usePlayerStore.getState();
    expect(state.currentSong).toBeNull();
    expect(state.isPlaying).toBe(false);
    expect(state.volume).toBe(0.7);
    expect(state.playlist).toEqual([]);
  });

  it('should set current song', () => {
    const song: Song = {
      id: '1',
      title: 'Test Song',
      artist: 'Test Artist',
      duration: 180,
      fileUrl: '/test.mp3',
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    usePlayerStore.getState().setCurrentSong(song);
    expect(usePlayerStore.getState().currentSong).toEqual(song);
  });

  it('should toggle playing state', () => {
    usePlayerStore.getState().setIsPlaying(true);
    expect(usePlayerStore.getState().isPlaying).toBe(true);

    usePlayerStore.getState().setIsPlaying(false);
    expect(usePlayerStore.getState().isPlaying).toBe(false);
  });

  it('should set volume within valid range', () => {
    usePlayerStore.getState().setVolume(0.5);
    expect(usePlayerStore.getState().volume).toBe(0.5);

    usePlayerStore.getState().setVolume(1.5);
    expect(usePlayerStore.getState().volume).toBe(1);

    usePlayerStore.getState().setVolume(-0.5);
    expect(usePlayerStore.getState().volume).toBe(0);
  });

  it('should toggle shuffle', () => {
    expect(usePlayerStore.getState().shuffle).toBe(false);
    usePlayerStore.getState().toggleShuffle();
    expect(usePlayerStore.getState().shuffle).toBe(true);
    usePlayerStore.getState().toggleShuffle();
    expect(usePlayerStore.getState().shuffle).toBe(false);
  });

  it('should cycle through repeat modes', () => {
    expect(usePlayerStore.getState().repeat).toBe('none');
    usePlayerStore.getState().setRepeat('one');
    expect(usePlayerStore.getState().repeat).toBe('one');
    usePlayerStore.getState().setRepeat('all');
    expect(usePlayerStore.getState().repeat).toBe('all');
  });

  it('should play next song in playlist', () => {
    const songs: Song[] = [
      {
        id: '1',
        title: 'Song 1',
        artist: 'Artist',
        duration: 180,
        fileUrl: '/1.mp3',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: '2',
        title: 'Song 2',
        artist: 'Artist',
        duration: 180,
        fileUrl: '/2.mp3',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    usePlayerStore.setState({
      playlist: songs,
      currentIndex: 0,
      currentSong: songs[0],
    });

    usePlayerStore.getState().playNext();
    const state = usePlayerStore.getState();
    expect(state.currentIndex).toBe(1);
    expect(state.currentSong).toEqual(songs[1]);
  });
});

describe('EqualizerStore', () => {
  it('should initialize with default state', () => {
    const state = useEqualizerStore.getState();
    expect(state.enabled).toBe(false);
    expect(state.preset).toBe('flat');
    expect(state.bands).toHaveLength(10);
  });

  it('should toggle enabled state', () => {
    useEqualizerStore.getState().setEnabled(true);
    expect(useEqualizerStore.getState().enabled).toBe(true);

    useEqualizerStore.getState().setEnabled(false);
    expect(useEqualizerStore.getState().enabled).toBe(false);
  });

  it('should set preset', () => {
    useEqualizerStore.getState().setPreset('rock');
    expect(useEqualizerStore.getState().preset).toBe('rock');
  });

  it('should reset bands', () => {
    const customBands = useEqualizerStore.getState().bands.map(b => ({
      ...b,
      gain: 5,
    }));

    useEqualizerStore.getState().setBands(customBands);
    expect(useEqualizerStore.getState().bands[0].gain).toBe(5);

    useEqualizerStore.getState().resetBands();
    expect(useEqualizerStore.getState().bands[0].gain).toBe(0);
    expect(useEqualizerStore.getState().preset).toBe('flat');
  });
});
