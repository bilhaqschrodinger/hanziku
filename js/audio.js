(function () {
  'use strict';

  const MUTE_KEY = 'hanziku_v1_muted';
  let muted = false;
  let audioCtx = null;
  let cachedVoices = [];
  let memoryFallbackMuted = false;

  try {
    muted = localStorage.getItem(MUTE_KEY) === '1';
  } catch (e) {
    muted = memoryFallbackMuted;
  }

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    cachedVoices = window.speechSynthesis.getVoices() || [];
    return cachedVoices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    if (typeof window.speechSynthesis.addEventListener === 'function') {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  function pickZhVoice() {
    const voices = cachedVoices.length ? cachedVoices : loadVoices();
    if (!voices.length) return null;
    const exact = voices.find(v => /^zh[-_]?CN$/i.test(v.lang));
    if (exact) return exact;
    const mandarin = voices.find(v => /^zh/i.test(v.lang));
    return mandarin || null;
  }

  function ensureAudioCtx() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(function () {});
      }
      return audioCtx;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, gainPeak, type) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playSfx(type) {
    if (muted) return;
    try {
      switch (type) {
        case 'correct':
          playTone(523.25, 0, 0.14, 0.08, 'sine');
          playTone(659.25, 0.08, 0.2, 0.08, 'sine');
          break;
        case 'combo':
          playTone(523.25, 0, 0.12, 0.07, 'triangle');
          playTone(659.25, 0.07, 0.12, 0.08, 'triangle');
          playTone(783.99, 0.14, 0.24, 0.08, 'sine');
          break;
        case 'wrong':
          playTone(260, 0, 0.12, 0.07, 'triangle');
          playTone(215, 0.09, 0.18, 0.06, 'triangle');
          break;
        case 'flip':
          playTone(440, 0, 0.07, 0.035, 'sine');
          break;
        case 'merge':
          playTone(440, 0, 0.12, 0.07, 'sine');
          playTone(587.33, 0.07, 0.14, 0.07, 'sine');
          playTone(880, 0.15, 0.26, 0.08, 'sine');
          break;
        case 'win':
          playTone(523.25, 0, 0.14, 0.08, 'sine');
          playTone(659.25, 0.1, 0.14, 0.08, 'sine');
          playTone(783.99, 0.2, 0.16, 0.08, 'sine');
          playTone(1046.5, 0.3, 0.34, 0.09, 'sine');
          break;
      }
    } catch (e) {
      // Ignore WebAudio autoplay restrictions cleanly
    }
  }

  function speak(text, rate, forceSpeak) {
    if (muted && !forceSpeak) {
      return { ok: false, muted: true };
    }
    if (!('speechSynthesis' in window) || !text) {
      return { ok: false, fallback: true };
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      const zhVoice = pickZhVoice();
      if (zhVoice) {
        utter.voice = zhVoice;
        utter.lang = zhVoice.lang;
      } else {
        utter.lang = 'zh-CN';
      }
      utter.rate = typeof rate === 'number' ? rate : 0.85;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
      return { ok: true, fallback: !zhVoice };
    } catch (e) {
      return { ok: false, fallback: true };
    }
  }

  function isMuted() {
    return muted;
  }

  function setMuted(val) {
    muted = Boolean(val);
    memoryFallbackMuted = muted;
    try {
      localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    } catch (e) {
      // Ignore storage quota / private mode
    }
    if (muted && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
    return muted;
  }

  function toggleMute() {
    return setMuted(!muted);
  }

  window.HanziAudio = {
    speak: speak,
    playSfx: playSfx,
    isMuted: isMuted,
    setMuted: setMuted,
    toggleMute: toggleMute
  };
})();
