import { EqualizerBand } from '../types';

class AudioService {
  private audioContext: AudioContext | null = null;
  private audioElement: HTMLAudioElement | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private gainNode: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private equalizerNodes: BiquadFilterNode[] = [];

  initialize(audioElement: HTMLAudioElement) {
    this.audioElement = audioElement;
    this.audioContext = new AudioContext();

    // Create audio nodes
    this.sourceNode = this.audioContext.createMediaElementSource(audioElement);
    this.gainNode = this.audioContext.createGain();
    this.analyserNode = this.audioContext.createAnalyser();

    // Configure analyser
    this.analyserNode.fftSize = 256;

    // Create equalizer bands
    this.createEqualizerBands();

    // Connect nodes
    this.connectNodes();
  }

  private createEqualizerBands() {
    if (!this.audioContext) return;

    const frequencies = [60, 170, 310, 600, 1000, 3000, 6000, 12000, 14000, 16000];

    this.equalizerNodes = frequencies.map((freq) => {
      const filter = this.audioContext!.createBiquadFilter();
      filter.type = 'peaking';
      filter.frequency.value = freq;
      filter.Q.value = 1;
      filter.gain.value = 0;
      return filter;
    });
  }

  private connectNodes() {
    if (!this.sourceNode || !this.gainNode || !this.analyserNode) return;

    let currentNode: AudioNode = this.sourceNode;

    // Connect equalizer bands in series
    this.equalizerNodes.forEach((filter) => {
      currentNode.connect(filter);
      currentNode = filter;
    });

    // Connect to analyser and gain
    currentNode.connect(this.analyserNode);
    this.analyserNode.connect(this.gainNode);
    this.gainNode.connect(this.audioContext!.destination);
  }

  setVolume(volume: number) {
    if (this.gainNode) {
      this.gainNode.gain.value = volume;
    }
  }

  setEqualizerBands(bands: EqualizerBand[]) {
    bands.forEach((band, index) => {
      if (this.equalizerNodes[index]) {
        this.equalizerNodes[index].gain.value = band.gain;
      }
    });
  }

  getFrequencyData(): Uint8Array {
    if (!this.analyserNode) return new Uint8Array(0);

    const dataArray = new Uint8Array(this.analyserNode.frequencyBinCount);
    this.analyserNode.getByteFrequencyData(dataArray);
    return dataArray;
  }

  getTimeDomainData(): Uint8Array {
    if (!this.analyserNode) return new Uint8Array(0);

    const dataArray = new Uint8Array(this.analyserNode.frequencyBinCount);
    this.analyserNode.getByteTimeDomainData(dataArray);
    return dataArray;
  }

  resume() {
    if (this.audioContext?.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  suspend() {
    if (this.audioContext?.state === 'running') {
      this.audioContext.suspend();
    }
  }

  destroy() {
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
    }
  }
}

export default new AudioService();
