import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import html2canvas from 'html2canvas';
import { Download, Video, X, Camera } from 'lucide-react';

const ExportModal = ({ isOpen, onClose, chatRef }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportType, setExportType] = useState(null);

  const exportAsImage = async () => {
    setIsExporting(true);
    try {
      const canvas = await html2canvas(chatRef.current, {
        scale: 2,
        backgroundColor: null,
        logging: false,
        useCORS: true,
      });
      
      const link = document.createElement('a');
      link.download = 'chat-meme.png';
      link.href = canvas.toDataURL();
      link.click();
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
      onClose();
    }
  };

  const exportAsVideo = async () => {
    setIsExporting(true);
    // Simulate video export (in production, you'd use a library like ffmpeg)
    setTimeout(() => {
      alert('Video export would be processed here. In production, this would use a video encoding library.');
      setIsExporting(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="glass-morphism rounded-2xl p-6 max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gradient">Export Chat</h3>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={exportAsImage}
                disabled={isExporting}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl hover:opacity-90 transition disabled:opacity-50"
              >
                <div className="flex items-center space-x-3">
                  <Camera size={24} />
                  <div className="text-left">
                    <div className="font-semibold">PNG Image</div>
                    <div className="text-xs opacity-90">High-quality screenshot</div>
                  </div>
                </div>
                <Download size={20} />
              </button>

              <button
                onClick={exportAsVideo}
                disabled={isExporting}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:opacity-90 transition disabled:opacity-50"
              >
                <div className="flex items-center space-x-3">
                  <Video size={24} />
                  <div className="text-left">
                    <div className="font-semibold">MP4 Video</div>
                    <div className="text-xs opacity-90">Animated conversation</div>
                  </div>
                </div>
                <Video size={20} />
              </button>
            </div>

            <div className="mt-4 text-center text-xs text-gray-500">
              <p>Mock Chat • For Fun</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ExportModal;