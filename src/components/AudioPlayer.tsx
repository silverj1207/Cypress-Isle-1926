import { useState, useRef } from 'react';
import { Volume2, VolumeX, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
          setHasError(false);
        }).catch((e) => {
          console.error("Audio play failed:", e);
          setHasError(true);
          setIsPlaying(false);
        });
      }
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
    >
      {hasError && (
        <div className="bg-red-900/90 text-red-200 text-xs px-3 py-2 rounded-md border border-red-500/50 backdrop-blur-md shadow-lg">
          모바일 환경이나 네트워크 문제로 음원을 재생할 수 없습니다.
        </div>
      )}
      <button
        onClick={togglePlay}
        className="p-4 rounded-full bg-swamp-900/80 border border-gold-500/30 text-gold-500 hover:bg-gold-500/20 hover:border-gold-500 transition-all duration-300 backdrop-blur-md shadow-[0_0_15px_rgba(197,160,89,0.1)] hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] flex items-center justify-center group"
        aria-label="Toggle background music"
      >
        {isPlaying ? (
          <Volume2 size={24} className="group-hover:scale-110 transition-transform" />
        ) : hasError ? (
          <AlertCircle size={24} className="text-red-400 group-hover:scale-110 transition-transform" />
        ) : (
          <VolumeX size={24} className="group-hover:scale-110 transition-transform opacity-70" />
        )}
      </button>
      
      {/* 
        드롭박스 음원 링크 (raw=1 로 변경하여 모바일 직접 스트리밍 지원)
      */}
      <audio
        ref={audioRef}
        loop
        playsInline
        preload="auto"
        src="https://www.dropbox.com/scl/fi/u415wzin2xgqb2b94lq66/.mp3?rlkey=wmv2n0d00ov4cbb7tvevb799p&st=1yx5jgm3&raw=1"
        onError={() => setHasError(true)}
      />
    </motion.div>
  );
}
