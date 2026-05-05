import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, RotateCcw } from 'lucide-react';

const StoryMode = ({ messages, chatContainerRef, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (isPlaying && currentIndex < messages.length) {
      setIsTyping(true);
      timeoutRef.current = setTimeout(() => {
        setIsTyping(false);
        setCurrentIndex(prev => prev + 1);
      }, 2000);
    } else if (currentIndex >= messages.length) {
      setIsPlaying(false);
    }

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isPlaying, currentIndex, messages.length]);

  useEffect(() => {
    if (chatContainerRef.current && currentIndex > 0) {
      const messageElements = chatContainerRef.current.children;
      if (messageElements[currentIndex - 1]) {
        messageElements[currentIndex - 1].scrollIntoView({
          behavior: 'smooth',
          block: 'center',
        });
      }
    }
  }, [currentIndex, chatContainerRef]);

  const startStory = () => {
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const pauseStory = () => {
    setIsPlaying(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  const resetStory = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed bottom-20 right-4 glass-morphism rounded-2xl p-4 z-40"
    >
      <div className="flex items-center space-x-3">
        <div className="text-sm font-semibold text-gradient">Story Mode</div>
        <div className="flex space-x-2">
          {!isPlaying && currentIndex === 0 && (
            <button
              onClick={startStory}
              className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg hover:opacity-90"
            >
              <Play size={16} />
            </button>
          )}
          {isPlaying && (
            <button
              onClick={pauseStory}
              className="p-2 bg-yellow-500 rounded-lg hover:opacity-90"
            >
              <Pause size={16} />
            </button>
          )}
          {(currentIndex > 0 || !isPlaying) && (
            <button
              onClick={resetStory}
              className="p-2 bg-gray-500 rounded-lg hover:opacity-90"
            >
              <RotateCcw size={16} />
            </button>
          )}
        </div>
        <div className="text-xs text-gray-500">
          {currentIndex}/{messages.length}
        </div>
      </div>
      {isTyping && (
        <div className="mt-2 text-xs text-blue-500 animate-pulse">
          Typing...
        </div>
      )}
    </motion.div>
  );
};

export default StoryMode;