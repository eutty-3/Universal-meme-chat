import { useEffect, useRef, useCallback } from 'react';
import { useDebounce } from './useDebounce';

export const useAutoSave = (data, saveFunction, delay = 30000, enabled = true) => {
  const debouncedData = useDebounce(data, delay);
  const lastSavedRef = useRef(null);
  const isSavingRef = useRef(false);

  const save = useCallback(async () => {
    if (!enabled || isSavingRef.current) return;
    
    try {
      isSavingRef.current = true;
      await saveFunction(data);
      lastSavedRef.current = new Date();
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      isSavingRef.current = false;
    }
  }, [data, saveFunction, enabled]);

  useEffect(() => {
    if (enabled && debouncedData && !isSavingRef.current) {
      save();
    }
  }, [debouncedData, save, enabled]);

  const getLastSavedTime = useCallback(() => {
    return lastSavedRef.current;
  }, []);

  return { save, getLastSavedTime, isSaving: isSavingRef.current };
};