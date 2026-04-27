import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music, ListMusic } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Neon Pulse",
    artist: "Cyber Synth",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "#39FF14",
    albumArt: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=300&h=300&fit=crop"
  },
  {
    id: 2,
    title: "Cyber Runner",
    artist: "Vector Ghost",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "#FF007F",
    albumArt: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300&h=300&fit=crop"
  },
  {
    id: 3,
    title: "Midnight Grid",
    artist: "Retro Wave",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00F3FF",
    albumArt: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [showPlaylist, setShowPlaylist] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const track = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback error", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handleBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-full max-w-md bg-dark-surface border border-white/10 rounded-2xl p-6 shadow-2xl relative">
      <audio 
        ref={audioRef}
        src={track.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="flex items-center gap-6 mb-8">
        {/* Album Art */}
        <div className="relative group flex-shrink-0">
          <motion.div
            animate={{
              rotate: isPlaying ? 360 : 0
            }}
            transition={{
              repeat: Infinity,
              duration: 10,
              ease: "linear"
            }}
            className="w-24 h-24 rounded-full border-2 border-white/10 p-1 flex items-center justify-center relative overflow-hidden"
            style={{ borderColor: isPlaying ? track.color : 'rgba(255,255,255,0.1)' }}
          >
            <img 
              referrerPolicy="no-referrer"
              src={track.albumArt} 
              alt={track.title}
              className="w-full h-full object-cover rounded-full"
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-[35%] bg-dark-surface rounded-full border border-white/10" />
          </motion.div>
          {isPlaying && (
            <div className="absolute -inset-2 rounded-full blur-xl opacity-20" style={{ backgroundColor: track.color }} />
          )}
        </div>

        {/* Track Info */}
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold truncate text-white leading-tight">{track.title}</h3>
          <p className="text-sm text-white/50 truncate mb-4">{track.artist}</p>
          <div className="flex items-center gap-2">
            <Music className="w-3 h-3 text-neon-blue" />
            <span className="text-[10px] uppercase tracking-widest text-white/30 font-mono">Now Playing</span>
          </div>
        </div>
        
        <button 
          onClick={() => setShowPlaylist(!showPlaylist)}
          className={`p-2 rounded-lg transition-colors ${showPlaylist ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'}`}
        >
          <ListMusic className="w-5 h-5" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mb-6 group">
        <div className="flex justify-between text-[10px] font-mono text-white/40 mb-2 uppercase tracking-tight">
          <span>{formatTime(audioRef.current?.currentTime || 0)}</span>
          <span>{formatTime(audioRef.current?.duration || 0)}</span>
        </div>
        <div className="h-1.5 w-full bg-white/5 rounded-full relative overflow-hidden cursor-pointer">
          <motion.div 
            className="absolute top-0 left-0 h-full bg-neon-blue"
            style={{ width: `${progress}%`, boxShadow: '0 0 10px rgba(0,243,255,0.5)' }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Volume2 className="w-4 h-4 text-white/40" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-neon-blue"
          />
        </div>

        <div className="flex items-center gap-4">
          <button onClick={handleBack} className="text-white/60 hover:text-white transition-colors">
            <SkipBack className="w-6 h-6 fill-current" />
          </button>
          <button 
            onClick={togglePlay}
            className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-xl"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>
          <button onClick={handleNext} className="text-white/60 hover:text-white transition-colors">
            <SkipForward className="w-6 h-6 fill-current" />
          </button>
        </div>

        <div className="w-20" /> {/* Spacer */}
      </div>

      {/* Playlist Drawer */}
      <AnimatePresence>
        {showPlaylist && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-0 left-0 w-full h-full bg-dark-bg/95 backdrop-blur-md rounded-2xl p-6 z-50 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-sm font-mono uppercase tracking-[0.3em] text-white/50">Playlist</h4>
              <button onClick={() => setShowPlaylist(false)} className="text-white/40 hover:text-white transition-colors text-xs font-mono">CLOSE</button>
            </div>
            <div className="space-y-2">
              {TRACKS.map((t, idx) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setCurrentTrackIndex(idx);
                    setIsPlaying(true);
                    setShowPlaylist(false);
                  }}
                  className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all ${
                    idx === currentTrackIndex ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <img referrerPolicy="no-referrer" src={t.albumArt} alt={t.title} className="w-10 h-10 rounded-lg object-cover" />
                  <div className="flex-1 text-left">
                    <p className={`text-sm font-bold ${idx === currentTrackIndex ? 'text-neon-pink' : 'text-white'}`}>{t.title}</p>
                    <p className="text-xs text-white/40">{t.artist}</p>
                  </div>
                  {idx === currentTrackIndex && isPlaying && (
                    <div className="flex gap-0.5 items-end h-3">
                      <motion.div animate={{ height: [4, 12, 6] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-neon-pink" />
                      <motion.div animate={{ height: [8, 4, 12] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-0.5 bg-neon-pink" />
                      <motion.div animate={{ height: [12, 6, 8] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-0.5 bg-neon-pink" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
