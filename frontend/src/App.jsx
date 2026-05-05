// Add these imports at the top
import { useChatExport } from './hooks/useChatExport';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useMessageSound } from './hooks/useSoundEffect';
import { useAutoSave } from './hooks/useAutoSave';
import { useChatScroll } from './hooks/useChatScroll';
import { useKeyboardShortcuts, useDefaultShortcuts } from './hooks/useKeyboardShortcuts';
import { useUndoRedo } from './hooks/useUndoRedo';

// Inside AppContent component, add:
const { exportAsImage, exportAsJSON, isExporting } = useChatExport();
const [savedProjects, setSavedProjects, removeSavedProject] = useLocalStorage('savedProjects', []);
const playMessageSound = useMessageSound(true);
const { chatContainerRef, scrollToBottom } = useChatScroll(messages, showTyping);
const { state: undoRedoState, set: setUndoRedo, undo, redo, canUndo, canRedo } = useUndoRedo(messages);

// Auto-save feature
const saveToLocalStorage = useCallback(async (data) => {
  const project = {
    id: 'auto-save',
    name: 'Auto-saved Chat',
    messages: data,
    theme: currentTheme,
    timestamp: new Date().toISOString(),
  };
  setSavedProjects(prev => {
    const filtered = prev.filter(p => p.id !== 'auto-save');
    return [...filtered, project];
  });
}, [setSavedProjects, currentTheme]);

const { save: autoSave, getLastSavedTime } = useAutoSave(messages, saveToLocalStorage, 30000, true);

// Keyboard shortcuts
const shortcutCallbacks = {
  onSave: () => saveProject(),
  onExport: () => setIsExportModalOpen(true),
  onUndo: undo,
  onRedo: redo,
  onEscape: () => setIsExportModalOpen(false),
};
useDefaultShortcuts(shortcutCallbacks);

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';
import ChatBubble from './components/ChatBubble';
import ChatEditor from './components/ChatEditor';
import ThemeSelector from './components/ThemeSelector';
import ExportModal from './components/ExportModal';
import StoryMode from './components/StoryMode';
import CustomThemeCreator from './components/CustomThemeCreator';
import { defaultMessages, themes } from './utils/themes';
import { Moon, Sun, Sparkles } from 'lucide-react';

const AppContent = () => {
  const { currentTheme, darkMode, toggleDarkMode, themes: themeList } = useTheme();
  const [messages, setMessages] = useState(defaultMessages);
  const [showTyping, setShowTyping] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isStoryModeOpen, setIsStoryModeOpen] = useState(false);
  const [isCustomCreatorOpen, setIsCustomCreatorOpen] = useState(false);
  const [savedProjects, setSavedProjects] = useState([]);
  const chatRef = useRef(null);
  const chatContainerRef = useRef(null);

  const activeTheme = themeList.find(t => t.id === currentTheme) || themes.whatsapp;

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await fetch('/api/chats');
      const data = await response.json();
      setSavedProjects(data);
    } catch (error) {
      console.error('Failed to load projects:', error);
    }
  };

  const saveProject = async () => {
    const project = {
      id: Date.now().toString(),
      name: `Chat ${new Date().toLocaleString()}`,
      messages,
      theme: currentTheme,
      createdAt: new Date().toISOString(),
    };
    
    try {
      await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(project),
      });
      loadProjects();
      alert('Project saved successfully!');
    } catch (error) {
      console.error('Failed to save project:', error);
    }
  };

  const loadProject = (project) => {
    setMessages(project.messages);
    // setCurrentTheme(project.theme);
    alert('Project loaded!');
  };

  const addTypingIndicator = () => {
    setShowTyping(true);
    setTimeout(() => setShowTyping(false), 3000);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="relative min-h-screen overflow-hidden">
        {/* Animated Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-pink-500/20" />
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        {/* Header */}
        <header className="glass-morphism sticky top-0 z-30 px-4 py-3">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles className="text-purple-500" size={28} />
              <h1 className="text-2xl font-bold text-gradient">Chat Meme Generator</h1>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-xl glass-card hover:scale-105 transition"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={() => setIsStoryModeOpen(!isStoryModeOpen)}
                className="px-4 py-2 glass-card rounded-xl hover:scale-105 transition text-sm font-semibold"
              >
                Story Mode
              </button>
              <button
                onClick={saveProject}
                className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-500 rounded-xl hover:opacity-90 transition text-sm font-semibold"
              >
                Save Project
              </button>
              <button
                onClick={() => setIsExportModalOpen(true)}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl hover:opacity-90 transition text-sm font-semibold"
              >
                Export
              </button>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Chat Preview */}
            <div className="lg:col-span-2">
              <div className="glass-morphism rounded-2xl overflow-hidden">
                <div
                  className="h-[600px] overflow-y-auto p-4"
                  style={{ backgroundColor: activeTheme.colors.background }}
                  ref={chatContainerRef}
                >
                  <div ref={chatRef}>
                    {messages.map((message) => (
                      <ChatBubble
                        key={message.id}
                        message={message}
                        theme={activeTheme}
                      />
                    ))}
                    {showTyping && (
                      <ChatBubble
                        message={{ sender: 'other' }}
                        theme={activeTheme}
                        isTyping={true}
                      />
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <ChatEditor
                messages={messages}
                setMessages={setMessages}
                onAddTyping={addTypingIndicator}
              />
              <ThemeSelector onOpenCustomCreator={() => setIsCustomCreatorOpen(true)} />
              
              {/* Saved Projects */}
              {savedProjects.length > 0 && (
                <div className="glass-morphism rounded-2xl p-4">
                  <h3 className="text-lg font-semibold text-gradient mb-3">Saved Projects</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {savedProjects.map((project) => (
                      <button
                        key={project.id}
                        onClick={() => loadProject(project)}
                        className="w-full text-left p-2 rounded-lg hover:bg-white/10 transition text-sm"
                      >
                        {project.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>

        {/* Modals */}
        <ExportModal
          isOpen={isExportModalOpen}
          onClose={() => setIsExportModalOpen(false)}
          chatRef={chatRef}
        />
        
        <AnimatePresence>
          {isStoryModeOpen && (
            <StoryMode
              messages={messages}
              chatContainerRef={chatContainerRef}
              onClose={() => setIsStoryModeOpen(false)}
            />
          )}
        </AnimatePresence>

        <CustomThemeCreator
          isOpen={isCustomCreatorOpen}
          onClose={() => setIsCustomCreatorOpen(false)}
        />

        {/* Watermark */}
        <div className="fixed bottom-2 right-2 text-xs text-gray-400">
          Mock Chat • For Fun
        </div>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;