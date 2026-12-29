// audio.js - Web Audio API 16-bit Retro Chiptune & SFX Engine
class RetroAudioEngine {
    constructor() {
        this.ctx = null;
        this.isMuted = false;
        this.bgmPlaying = false;
        this.bgmTimer = null;
        this.bgmStep = 0;
        this.scale = [293.66, 311.13, 369.99, 392.00, 440.00, 466.16, 554.37, 587.33]; // D Phrygian Dominant (Middle Eastern / Crusader vibe)
    }

    init() {
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.isMuted) {
            this.stopBGM();
        } else {
            this.startBGM();
        }
        return this.isMuted;
    }

    playNote(freq, type, duration, startTime = 0, gainLevel = 0.15) {
        if (this.isMuted || !this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + startTime);
        
        gain.gain.setValueAtTime(gainLevel, this.ctx.currentTime + startTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + startTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(this.ctx.currentTime + startTime);
        osc.stop(this.ctx.currentTime + startTime + duration);
    }

    // Sound Effect: Sword Slash
    playSlash() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(80, now + 0.15);

        // Noise buffer for blade friction
        const bufferSize = this.ctx.sampleRate * 0.12;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * 0.6;
        }
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const noiseFilter = this.ctx.createBiquadFilter();
        noiseFilter.type = 'bandpass';
        noiseFilter.frequency.setValueAtTime(1200, now);
        noiseFilter.Q.setValueAtTime(3, now);

        const noiseGain = this.ctx.createGain();
        noiseGain.gain.setValueAtTime(0.3, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.ctx.destination);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        noise.start(now);
        osc.stop(now + 0.15);
        noise.stop(now + 0.12);
    }

    // Sound Effect: Holy Smite (Angelic Radiance + Piercing Chord)
    playHolySmite() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const freqs = [587.33, 739.99, 880.00, 1174.66]; // D maj triad + high octave
        freqs.forEach((f, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(f, now + idx * 0.04);
            gain.gain.setValueAtTime(0.18, now + idx * 0.04);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5 + idx * 0.05);

            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.04);
            osc.stop(now + 0.6);
        });

        // Add celestial chime
        const bell = this.ctx.createOscillator();
        const bellGain = this.ctx.createGain();
        bell.type = 'sine';
        bell.frequency.setValueAtTime(1760, now);
        bellGain.gain.setValueAtTime(0.25, now);
        bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
        bell.connect(bellGain);
        bellGain.connect(this.ctx.destination);
        bell.start(now);
        bell.stop(now + 0.7);
    }

    // Sound Effect: Divine Aegis (Shield / Protect)
    playShield() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.linearRampToValueAtTime(620, now + 0.25);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
    }

    // Sound Effect: Holy Prayer / Healing Chime
    playHeal() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const notes = [440, 554.37, 659.25, 880, 1108.73];
        notes.forEach((f, idx) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(f, now + idx * 0.07);
            gain.gain.setValueAtTime(0.15, now + idx * 0.07);
            gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.4);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + idx * 0.07);
            osc.stop(now + idx * 0.07 + 0.4);
        });
    }

    // Sound Effect: Enemy Attack / Scimitar Slash
    playEnemyAttack() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(70, now + 0.18);
        gain.gain.setValueAtTime(0.22, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.18);
    }

    // Sound Effect: Divine Judgment Ultimate
    playJudgment() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const now = this.ctx.currentTime;
        // Low rumble
        const rumble = this.ctx.createOscillator();
        const rumbleGain = this.ctx.createGain();
        rumble.type = 'sawtooth';
        rumble.frequency.setValueAtTime(110, now);
        rumble.frequency.linearRampToValueAtTime(45, now + 0.7);
        rumbleGain.gain.setValueAtTime(0.35, now);
        rumbleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
        rumble.connect(rumbleGain);
        rumbleGain.connect(this.ctx.destination);
        rumble.start(now);
        rumble.stop(now + 0.8);

        // Blinding high frequency chord
        [880, 1108.73, 1318.5, 1760].forEach((freq) => {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + 0.1);
            gain.gain.setValueAtTime(0.2, now + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now + 0.1);
            osc.stop(now + 0.9);
        });
    }

    // Sound Effect: Victory Fanfare
    playVictory() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const notes = [
            { f: 587.33, d: 0.15, t: 0 },
            { f: 587.33, d: 0.15, t: 0.16 },
            { f: 587.33, d: 0.15, t: 0.32 },
            { f: 739.99, d: 0.35, t: 0.48 },
            { f: 659.25, d: 0.2,  t: 0.85 },
            { f: 739.99, d: 0.15, t: 1.05 },
            { f: 880.00, d: 0.6,  t: 1.25 }
        ];
        notes.forEach(n => {
            this.playNote(n.f, 'triangle', n.d, n.t, 0.22);
            this.playNote(n.f / 2, 'sawtooth', n.d, n.t, 0.1);
        });
    }

    // Sound Effect: Defeat
    playDefeat() {
        this.init();
        if (this.isMuted || !this.ctx) return;
        const notes = [
            { f: 440, d: 0.25, t: 0 },
            { f: 415.3, d: 0.25, t: 0.3 },
            { f: 392, d: 0.3, t: 0.6 },
            { f: 369.99, d: 0.6, t: 0.95 }
        ];
        notes.forEach(n => {
            this.playNote(n.f, 'sawtooth', n.d, n.t, 0.18);
        });
    }

    // Procedural 16-bit Background Melody (Middle-Eastern Crusader Motif)
    startBGM() {
        if (this.bgmPlaying || this.isMuted) return;
        this.init();
        this.bgmPlaying = true;
        this.bgmStep = 0;

        // Arabian Phrygian Dominant Bass & Lead Patterns in 16th notes
        const melody = [
            // Bar 1
            293.66, null, 311.13, 369.99, 392.00, null, 369.99, 311.13,
            293.66, 311.13, 369.99, 392.00, 440.00, 466.16, 440.00, 392.00,
            // Bar 2
            369.99, null, 392.00, 440.00, 466.16, null, 554.37, 466.16,
            440.00, 392.00, 369.99, 311.13, 293.66, null, 293.66, null
        ];

        const bassLine = [
            146.83, 146.83, 146.83, 146.83,
            155.56, 155.56, 155.56, 155.56,
            184.99, 184.99, 184.99, 184.99,
            146.83, 146.83, 220.00, 146.83
        ];

        const tempoMs = 180; // Fast-paced adventure pulse

        this.bgmTimer = setInterval(() => {
            if (this.isMuted) return;
            const currentMelody = melody[this.bgmStep % melody.length];
            const currentBass = bassLine[Math.floor(this.bgmStep / 2) % bassLine.length];

            if (currentMelody) {
                this.playNote(currentMelody, 'triangle', 0.14, 0, 0.08);
            }
            if (this.bgmStep % 2 === 0 && currentBass) {
                this.playNote(currentBass, 'sawtooth', 0.22, 0, 0.05);
            }

            // Light percussion click on beats
            if (this.bgmStep % 4 === 0) {
                this.playPercussion(true);
            } else if (this.bgmStep % 2 === 0) {
                this.playPercussion(false);
            }

            this.bgmStep++;
        }, tempoMs);
    }

    playPercussion(isHeavy) {
        if (!this.ctx || this.isMuted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = isHeavy ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(isHeavy ? 120 : 200, now);
        osc.frequency.exponentialRampToValueAtTime(30, now + 0.08);

        gain.gain.setValueAtTime(isHeavy ? 0.08 : 0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
    }

    stopBGM() {
        this.bgmPlaying = false;
        if (this.bgmTimer) {
            clearInterval(this.bgmTimer);
            this.bgmTimer = null;
        }
    }
}

window.retroAudio = new RetroAudioEngine();
