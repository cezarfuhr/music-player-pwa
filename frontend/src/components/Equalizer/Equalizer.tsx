import React, { useEffect, useRef } from 'react';
import { useEqualizerStore } from '../../store/usePlayerStore';
import audioService from '../../services/audioService';
import './Equalizer.css';

const PRESETS = {
  flat: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  rock: [5, 4, -3, -4, -2, 2, 4, 5, 5, 5],
  pop: [-2, -1, 0, 2, 4, 4, 2, 0, -1, -2],
  jazz: [4, 3, 1, 2, -2, -2, 0, 2, 3, 4],
  classical: [5, 4, 3, 2, -2, -2, 0, 2, 3, 4],
  bass: [8, 6, 4, 2, 0, 0, 0, 0, 0, 0],
  treble: [0, 0, 0, 0, 0, 2, 4, 6, 8, 8],
};

export const Equalizer: React.FC = () => {
  const { enabled, bands, preset, setEnabled, setBands, setPreset } = useEqualizerStore();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    if (enabled) {
      audioService.setEqualizerBands(bands);
    }
  }, [enabled, bands]);

  useEffect(() => {
    if (!enabled || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const dataArray = audioService.getFrequencyData();
      const bufferLength = dataArray.length;

      ctx.fillStyle = '#0a0a0a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const barWidth = (canvas.width / bufferLength) * 2.5;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;

        const gradient = ctx.createLinearGradient(0, canvas.height, 0, canvas.height - barHeight);
        gradient.addColorStop(0, '#1db954');
        gradient.addColorStop(0.5, '#1ed760');
        gradient.addColorStop(1, '#1fdf64');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);

        x += barWidth + 1;
      }

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [enabled]);

  const handleBandChange = (index: number, gain: number) => {
    const newBands = [...bands];
    newBands[index] = { ...newBands[index], gain };
    setBands(newBands);
    setPreset('custom');
  };

  const handlePresetChange = (presetName: string) => {
    const presetValues = PRESETS[presetName as keyof typeof PRESETS];
    if (presetValues) {
      const newBands = bands.map((band, index) => ({
        ...band,
        gain: presetValues[index],
      }));
      setBands(newBands);
      setPreset(presetName);
    }
  };

  return (
    <div className="equalizer">
      <div className="equalizer-header">
        <h3>Equalizer</h3>
        <label className="equalizer-toggle">
          <input
            type="checkbox"
            checked={enabled}
            onChange={(e) => setEnabled(e.target.checked)}
          />
          <span>Enable</span>
        </label>
      </div>

      {enabled && (
        <>
          <div className="equalizer-visualizer">
            <canvas ref={canvasRef} width={600} height={100} />
          </div>

          <div className="equalizer-presets">
            <label>Preset:</label>
            <select value={preset} onChange={(e) => handlePresetChange(e.target.value)}>
              {Object.keys(PRESETS).map((presetName) => (
                <option key={presetName} value={presetName}>
                  {presetName.charAt(0).toUpperCase() + presetName.slice(1)}
                </option>
              ))}
              {preset === 'custom' && <option value="custom">Custom</option>}
            </select>
          </div>

          <div className="equalizer-bands">
            {bands.map((band, index) => (
              <div key={band.frequency} className="equalizer-band">
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="0.1"
                  value={band.gain}
                  onChange={(e) => handleBandChange(index, parseFloat(e.target.value))}
                  orient="vertical"
                />
                <span className="band-value">{band.gain.toFixed(1)}dB</span>
                <span className="band-frequency">
                  {band.frequency >= 1000
                    ? `${(band.frequency / 1000).toFixed(1)}k`
                    : band.frequency}
                  Hz
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
