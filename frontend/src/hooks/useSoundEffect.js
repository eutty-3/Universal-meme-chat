import { useCallback, useRef, useEffect } from 'react';
import { Howl } from 'howler';

export const useSoundEffect = (soundFile, options = {}) => {
  const soundRef = useRef(null);

  useEffect(() => {
    if (soundFile) {
      soundRef.current = new Howl({
        src: [soundFile],
        volume: options.volume || 0.5,
        preload: true,
        ...options,
      });
    }

    return () => {
      if (soundRef.current) {
        soundRef.current.unload();
      }
    };
  }, [soundFile, options]);

  const play = useCallback(() => {
    if (soundRef.current && options.enabled !== false) {
      soundRef.current.play();
    }
  }, [options.enabled]);

  const stop = useCallback(() => {
    if (soundRef.current) {
      soundRef.current.stop();
    }
  }, []);

  const setVolume = useCallback((volume) => {
    if (soundRef.current) {
      soundRef.current.volume(volume);
    }
  }, []);

  return { play, stop, setVolume };
};

// Predefined sound effects
export const useMessageSound = (enabled = true) => {
  // Using Web Audio API for simple beep since we don't have actual sound files
  const playBeep = useCallback(() => {
    if (!enabled) return;
    
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 880;
      gainNode.gain.value = 0.1;
      
      oscillator.start();
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioContext.currentTime + 0.5);
      oscillator.stop(audioContext.currentTime + 0.5);
      
      // Close context after sound
      setTimeout(() => audioContext.close(), 600);
    } catch (error) {
      console.log('Audio not supported');
    }
  }, [enabled]);
  
  return playBeep;
};