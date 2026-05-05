import { useEffect } from 'react';

export const useThemeTransition = (themeId, duration = 300) => {
  useEffect(() => {
    if (!document.startViewTransition) {
      // Fallback for browsers that don't support View Transitions
      return;
    }

    const style = document.createElement('style');
    style.textContent = `
      ::view-transition-old(root),
      ::view-transition-new(root) {
        animation-duration: ${duration}ms;
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [duration]);

  const transitionTheme = async (newThemeId, callback) => {
    if (document.startViewTransition) {
      await document.startViewTransition(() => {
        callback();
      }).finished;
    } else {
      callback();
    }
  };

  return { transitionTheme };
};