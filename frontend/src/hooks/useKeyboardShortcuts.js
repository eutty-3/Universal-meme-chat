import { useEffect, useCallback } from 'react';

export const useKeyboardShortcuts = (shortcuts, enabled = true) => {
  const handleKeyDown = useCallback((event) => {
    if (!enabled) return;
    
    // Don't trigger shortcuts when typing in input fields
    const isTyping = event.target.matches('input, textarea, [contenteditable="true"]');
    
    for (const shortcut of shortcuts) {
      const { key, ctrlKey = false, altKey = false, shiftKey = false, metaKey = false, handler } = shortcut;
      
      const keyMatch = event.key === key || event.code === key;
      const ctrlMatch = ctrlKey === event.ctrlKey;
      const altMatch = altKey === event.altKey;
      const shiftMatch = shiftKey === event.shiftKey;
      const metaMatch = metaKey === event.metaKey;
      
      if (keyMatch && ctrlMatch && altMatch && shiftMatch && metaMatch) {
        if (!isTyping || (isTyping && shortcut.allowInInput)) {
          event.preventDefault();
          handler(event);
          break;
        }
      }
    }
  }, [shortcuts, enabled]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};

// Example usage shortcuts
export const useDefaultShortcuts = (callbacks) => {
  const shortcuts = [
    { key: 's', ctrlKey: true, handler: callbacks.onSave, allowInInput: false },
    { key: 'e', ctrlKey: true, handler: callbacks.onExport, allowInInput: false },
    { key: 'd', ctrlKey: true, handler: callbacks.onDelete, allowInInput: false },
    { key: 'z', ctrlKey: true, handler: callbacks.onUndo, allowInInput: true },
    { key: 'y', ctrlKey: true, handler: callbacks.onRedo, allowInInput: true },
    { key: 'Escape', handler: callbacks.onEscape, allowInInput: true },
  ];
  
  useKeyboardShortcuts(shortcuts);
};