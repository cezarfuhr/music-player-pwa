import { create } from 'zustand';
import { Song, PlayerState, EqualizerBand } from '../types';

interface PlayerStore extends PlayerState {
  setCurrentSong: (song: Song | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setVolume: (volume: number) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setPlaylist: (songs: Song[]) => void;
  setCurrentIndex: (index: number) => void;
  setRepeat: (repeat: 'none' | 'one' | 'all') => void;
  toggleShuffle: () => void;
  playNext: () => void;
  playPrevious: () => void;
  playSong: (song: Song, playlist?: Song[]) => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  // Initial state
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  playlist: [],
  currentIndex: -1,
  repeat: 'none',
  shuffle: false,

  // Actions
  setCurrentSong: (song) => set({ currentSong: song }),

  setIsPlaying: (playing) => set({ isPlaying: playing }),

  setVolume: (volume) => set({ volume: Math.max(0, Math.min(1, volume)) }),

  setCurrentTime: (time) => set({ currentTime: time }),

  setDuration: (duration) => set({ duration }),

  setPlaylist: (songs) => set({ playlist: songs }),

  setCurrentIndex: (index) => set({ currentIndex: index }),

  setRepeat: (repeat) => set({ repeat }),

  toggleShuffle: () => set((state) => ({ shuffle: !state.shuffle })),

  playNext: () => {
    const { playlist, currentIndex, repeat, shuffle } = get();
    if (playlist.length === 0) return;

    let nextIndex = currentIndex;

    if (repeat === 'one') {
      // Keep same index
    } else if (shuffle) {
      nextIndex = Math.floor(Math.random() * playlist.length);
    } else {
      nextIndex = currentIndex + 1;
      if (nextIndex >= playlist.length) {
        nextIndex = repeat === 'all' ? 0 : currentIndex;
      }
    }

    if (nextIndex !== currentIndex || repeat === 'one') {
      set({
        currentIndex: nextIndex,
        currentSong: playlist[nextIndex],
        isPlaying: true,
      });
    }
  },

  playPrevious: () => {
    const { playlist, currentIndex, currentTime } = get();
    if (playlist.length === 0) return;

    // If more than 3 seconds played, restart current song
    if (currentTime > 3) {
      set({ currentTime: 0 });
      return;
    }

    const prevIndex = currentIndex > 0 ? currentIndex - 1 : playlist.length - 1;
    set({
      currentIndex: prevIndex,
      currentSong: playlist[prevIndex],
      isPlaying: true,
    });
  },

  playSong: (song, playlist) => {
    const newPlaylist = playlist || get().playlist;
    const index = newPlaylist.findIndex((s) => s.id === song.id);

    set({
      currentSong: song,
      playlist: newPlaylist,
      currentIndex: index >= 0 ? index : 0,
      isPlaying: true,
    });
  },
}));

interface EqualizerStore {
  enabled: boolean;
  bands: EqualizerBand[];
  preset: string;
  setEnabled: (enabled: boolean) => void;
  setBands: (bands: EqualizerBand[]) => void;
  setPreset: (preset: string) => void;
  resetBands: () => void;
}

const defaultBands: EqualizerBand[] = [
  { frequency: 60, gain: 0 },
  { frequency: 170, gain: 0 },
  { frequency: 310, gain: 0 },
  { frequency: 600, gain: 0 },
  { frequency: 1000, gain: 0 },
  { frequency: 3000, gain: 0 },
  { frequency: 6000, gain: 0 },
  { frequency: 12000, gain: 0 },
  { frequency: 14000, gain: 0 },
  { frequency: 16000, gain: 0 },
];

export const useEqualizerStore = create<EqualizerStore>((set) => ({
  enabled: false,
  bands: defaultBands,
  preset: 'flat',

  setEnabled: (enabled) => set({ enabled }),

  setBands: (bands) => set({ bands }),

  setPreset: (preset) => set({ preset }),

  resetBands: () => set({ bands: defaultBands, preset: 'flat' }),
}));
