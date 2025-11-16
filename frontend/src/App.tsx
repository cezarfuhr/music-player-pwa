import React from 'react';
import { Player } from './components/Player/Player';
import { Equalizer } from './components/Equalizer/Equalizer';
import { SongList } from './components/SongList/SongList';
import './App.css';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>🎵 Music Player PWA</h1>
      </header>

      <main className="app-main">
        <Equalizer />
        <SongList />
      </main>

      <Player />
    </div>
  );
}

export default App;
