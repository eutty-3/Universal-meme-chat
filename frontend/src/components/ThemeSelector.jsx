import React from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { Palette } from 'lucide-react';

const ThemeSelector = ({ onOpenCustomCreator }) => {
  const { themes, currentTheme, setCurrentTheme } = useTheme();

  return (
    <div className="glass-morphism rounded-2xl p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Palette size={20} className="text-purple-500" />
          <h3 className="text-lg font-semibold text-gradient">Themes</h3>
        </div>
        <button
          onClick={onOpenCustomCreator}
          className="px-3 py-1 text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:opacity-90 transition"
        >
          Create Custom
        </button>
      </div>
      
      <div className="grid grid-cols-2 gap-2">
        {themes.map((theme) => (
          <motion.button
            key={theme.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentTheme(theme.id)}
            className={`p-3 rounded-xl transition-all ${
              currentTheme === theme.id
                ? 'ring-2 ring-blue-500 shadow-lg'
                : 'hover:shadow-md'
            }`}
            style={{
              background: `linear-gradient(135deg, ${theme.colors.header}20, ${theme.colors.background}80)`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold" style={{ color: theme.colors.header }}>
                {theme.name}
              </span>
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: theme.colors.userBubble }}
              />
            </div>
            <div className="flex space-x-1">
              <div
                className="w-6 h-4 rounded-full"
                style={{ backgroundColor: theme.colors.otherBubble }}
              />
              <div
                className="w-6 h-4 rounded-full"
                style={{ backgroundColor: theme.colors.userBubble }}
              />
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default ThemeSelector;