import React, { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Volume2, VolumeX, Play, Pause, Music, ExternalLink } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingData';

/**
 * Plays background wedding music immediately upon card tap:
 * 1. If a local MP3 is detected via /api/audio, plays HTML5 <audio>.
 * 2. Otherwise uses YouTube IFrame API for the couple's Shorts track (GfEnBA2dPPA).
 * 3. If YouTube IFrame fails/blocks offline, gracefully falls back to a soft Web Audio API ambient sitar/tanpura drone.
 */
const MusicPlayer = forwardRef(function MusicPlayer({ visible, dbAudio }, ref) {
  const { t } = useTranslation();
  const [audioConfig, setAudioConfig] = useState({
    mode: 'youtube',
    localSrc: null,
    youtubeId: WEDDING_CONFIG.audio.youtubeId,
    youtubeUrl: WEDDING_CONFIG.audio.youtubeUrl,
  });

  useEffect(() => {
    if (dbAudio) {
      setAudioConfig((prev) => ({ ...prev, ...dbAudio }));
    }
  }, [dbAudio]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [usingFallbackTone, setUsingFallbackTone] = useState(false);

  const htmlAudioRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const webAudioRef = useRef(null);

  // Fetch /api/audio manifest to check if user dropped a local MP3 in /public/assets/audio/
  useEffect(() => {
    let active = true;
    fetch('/api/audio')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data) {
          setAudioConfig((prev) => ({ ...prev, ...data }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Load YouTube IFrame API cleanly once
  useEffect(() => {
    if (audioConfig.mode === 'local') return;

    const initPlayer = () => {
      if (ytPlayerRef.current || !window.YT || !window.YT.Player) return;
      try {
        ytPlayerRef.current = new window.YT.Player('wedding-yt-player', {
          height: '1',
          width: '1',
          videoId: audioConfig.youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            loop: 1,
            playlist: audioConfig.youtubeId,
            playsinline: 1,
            rel: 0,
          },
          events: {
            onReady: (event) => {
              ytReadyRef.current = true;
              event.target.setVolume(70);
              if (pendingPlayRef.current) {
                pendingPlayRef.current = false;
                try {
                  event.target.unMute();
                  event.target.playVideo();
                  setIsPlaying(true);
                } catch {
                  startFallbackAudio();
                }
              }
            },
            onStateChange: (event) => {
              if (window.YT && event.data === window.YT.PlayerState.PLAYING) {
                setIsPlaying(true);
                setUsingFallbackTone(false);
              } else if (window.YT && event.data === window.YT.PlayerState.PAUSED) {
                setIsPlaying(false);
              }
            },
            onError: () => {
              if (pendingPlayRef.current || isPlaying) {
                startFallbackAudio();
              }
            },
          },
        });
      } catch {
        // Fallback handled if user triggers play
      }
    };

    if (window.YT && window.YT.Player) {
      initPlayer();
    } else {
      const existingScript = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        tag.onerror = () => {
          // Offline or blocked network
        };
        document.head.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        initPlayer();
      };
    }
  }, [audioConfig.mode, audioConfig.youtubeId]);

  // Soft Web Audio pentatonic wedding chime / drone fallback for offline environments
  const startFallbackAudio = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!webAudioRef.current) {
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = isMuted ? 0 : 0.08;
        master.connect(ctx.destination);

        // Warm tanpura-like Sa-Pa harmonic drone
        const freqs = [196, 293.66, 392];
        const oscs = freqs.map((f) => {
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.value = f;
          g.gain.value = 0.25;
          osc.connect(g);
          g.connect(master);
          osc.start();
          return osc;
        });

        webAudioRef.current = { ctx, master, oscs };
      } else if (webAudioRef.current.ctx.state === 'suspended') {
        webAudioRef.current.ctx.resume();
      }
      setUsingFallbackTone(true);
      setIsPlaying(true);
    } catch {
      // Ignore audio context restriction errors
    }
  };

  const stopFallbackAudio = () => {
    if (webAudioRef.current && webAudioRef.current.ctx.state === 'running') {
      webAudioRef.current.ctx.suspend();
    }
  };

  const playMusic = () => {
    if (audioConfig.mode === 'local' && htmlAudioRef.current) {
      htmlAudioRef.current.muted = isMuted;
      htmlAudioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => startFallbackAudio());
      return;
    }

    if (ytReadyRef.current && ytPlayerRef.current && typeof ytPlayerRef.current.playVideo === 'function') {
      try {
        if (!isMuted) ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
        // Verify playback didn't silently stall offline after 1.8s
        setTimeout(() => {
          try {
            const state = ytPlayerRef.current?.getPlayerState?.();
            if (state !== 1 && state !== 3 && !usingFallbackTone) {
              startFallbackAudio();
            }
          } catch {
            // ignore
          }
        }, 1800);
      } catch {
        startFallbackAudio();
      }
    } else {
      pendingPlayRef.current = true;
      // If YouTube API fails to load within 2s (e.g. offline), start gentle ambient drone
      setTimeout(() => {
        if (pendingPlayRef.current && !ytReadyRef.current) {
          pendingPlayRef.current = false;
          startFallbackAudio();
        }
      }, 2000);
    }
  };

  const pauseMusic = () => {
    if (audioConfig.mode === 'local' && htmlAudioRef.current) {
      htmlAudioRef.current.pause();
    }
    if (ytReadyRef.current && ytPlayerRef.current && typeof ytPlayerRef.current.pauseVideo === 'function') {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    stopFallbackAudio();
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (htmlAudioRef.current) {
      htmlAudioRef.current.muted = nextMuted;
    }
    if (ytReadyRef.current && ytPlayerRef.current) {
      try {
        if (nextMuted) ytPlayerRef.current.mute();
        else ytPlayerRef.current.unMute();
      } catch {
        // ignore
      }
    }
    if (webAudioRef.current) {
      webAudioRef.current.master.gain.value = nextMuted ? 0 : 0.08;
    }
  };

  useImperativeHandle(ref, () => ({
    startPlayback: () => {
      playMusic();
    },
  }));

  useEffect(() => {
    return () => {
      if (webAudioRef.current) {
        try {
          webAudioRef.current.ctx.close();
        } catch {
          // ignore
        }
      }
    };
  }, []);

  return (
    <>
      {/* Hidden YouTube player container */}
      <div className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden pointer-events-none" aria-hidden="true">
        <div id="wedding-yt-player" />
      </div>

      {/* Optional Local MP3 Audio Element */}
      {audioConfig.localSrc && (
        <audio ref={htmlAudioRef} src={audioConfig.localSrc} loop preload="auto" />
      )}

      {/* Floating Audio Controller */}
      {visible && (
        <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex items-center gap-1.5 rounded-full border border-[#D4AF37]/60 bg-[#4A0912]/92 px-2.5 py-1.5 text-[#FFFDF7] shadow-[0_8px_24px_rgba(74,9,18,0.45)] backdrop-blur-md">
          {/* Play / Pause */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? t('music.pause') : t('music.play')}
            className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#F3E5AB] to-[#D4AF37] text-[#4A0912] shadow transition hover:scale-105 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
          </button>

          {/* Track Status */}
          <div className="hidden sm:flex flex-col pr-1 leading-tight">
            <span className="text-[11px] font-semibold text-[#F7E39C] flex items-center gap-1">
              <Music className="w-3 h-3 text-[#D4AF37]" />
              {t('music.track')}
            </span>
            <span className="text-[10px] text-[#FFFDF7]/75">
              {isMuted ? t('music.muted') : isPlaying ? t('music.playing') : t('music.paused')}
            </span>
          </div>

          {/* Animated Bars */}
          {isPlaying && !isMuted && (
            <div className="flex items-end gap-0.5 h-3 px-0.5" aria-hidden="true">
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-[pulse_0.9s_ease-in-out_infinite] h-1.5" />
              <span className="w-0.5 bg-[#F3E5AB] rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-3" />
              <span className="w-0.5 bg-[#D4AF37] rounded-full animate-[pulse_1.1s_ease-in-out_infinite] h-2" />
            </div>
          )}

          {/* Mute / Unmute */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? t('music.unmute') : t('music.mute')}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D4AF37]/40 text-[#F7E39C] hover:bg-[#6B0F1A] transition cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>

          {/* YouTube source link */}
          <a
            href={audioConfig.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={t('music.youtubeLink')}
            aria-label={t('music.youtubeLink')}
            className="flex h-6 w-6 items-center justify-center rounded-full text-[#F3E5AB]/70 hover:text-[#F3E5AB] transition"
          >
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </>
  );
});

export default MusicPlayer;
