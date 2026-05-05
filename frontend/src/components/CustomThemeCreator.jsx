import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save } from 'lucide-react';
import { ChromePicker } from 'react-color';
import { useTheme } from '../contexts/ThemeContext';

const CustomThemeCreator = ({ isOpen, onClose }) => {
  const { addCustomTheme } = useTheme();
  const [themeName, setThemeName] = useState('');
  const [colors, setColors] = useState({
    background: '#FFFFFF',
    userBubble: '#0084FF',
    otherBubble: '#E4E6EB',
    text: '#000000',
    header: '#0084FF',
    timeText: '#666666',
  });
  const [activeColorPicker, setActiveColorPicker] = useState(null);

  const saveTheme = () => {
    if (!themeName.trim()) return;
    
    addCustomTheme({
      name: themeName,
      colors,
      bubbleStyle: 'rounded-2xl',
      fontFamily: "'Inter', sans-serif",
      spacing: 'p-3',
    });
    
    onClose();
    setThemeName('');
    setColors({
      background: '#FFFFFF',
      userBubble: '#0084FF',
      otherBubble: '#E4E6EB',
      text: '#000000',
      header: '#0084FF',
      timeText: '#666666',
    });
  };

  const colorLabels = {
    background: 'Chat Background',
    userBubble: 'Your Messages',
    otherBubble: 'Their Messages',
    text: 'Text Color',
    header: 'Header Color',
    timeText: 'Time Text',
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
            className="glass-morphism rounded-2xl p-6 max-w-md w-full mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-gradient">Create Custom Theme</h3>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Theme Name</label>
                <input
                  type="text"
                  value={themeName}
                  onChange={(e) => setThemeName(e.target.value)}
                  placeholder="My Custom Theme"
                  className="w-full px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50"
                />
              </div>

              {Object.entries(colorLabels).map(([key, label]) => (
                <div key={key}>
                  <label className="block text-sm font-semibold mb-2">{label}</label>
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-10 h-10 rounded-lg cursor-pointer border-2 border-white shadow"
                      style={{ backgroundColor: colors[key] }}
                      onClick={() => setActiveColorPicker(activeColorPicker === key ? null : key)}
                    />
                    <span className="text-sm">{colors[key]}</span>
                  </div>
                  {activeColorPicker === key && (
                    <div className="mt-2">
                      <ChromePicker
                        color={colors[key]}
                        onChange={(color) => setColors({ ...colors, [key]: color.hex })}
                      />
                    </div>
                  )}
                </div>
              ))}

              <div className="mt-6 pt-4 border-t border-white/20">
                <button
                  onClick={saveTheme}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl hover:opacity-90 transition"
                >
                  <Save size={18} />
                  <span>Save Theme</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CustomThemeCreator;