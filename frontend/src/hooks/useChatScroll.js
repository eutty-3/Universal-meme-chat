import { useEffect, useRef, useCallback } from 'react';

export const useChatScroll = (messages, isTyping = false) => {
  const chatContainerRef = useRef(null);
  const shouldAutoScrollRef = useRef(true);

  const scrollToBottom = useCallback((behavior = 'smooth') => {
    if (chatContainerRef.current && shouldAutoScrollRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior,
      });
    }
  }, []);

  const scrollToMessage = useCallback((messageId, behavior = 'smooth') => {
    if (chatContainerRef.current) {
      const messageElement = chatContainerRef.current.querySelector(`[data-message-id="${messageId}"]`);
      if (messageElement) {
        messageElement.scrollIntoView({ behavior, block: 'center' });
      }
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (chatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      shouldAutoScrollRef.current = isNearBottom;
    }
  }, []);

  useEffect(() => {
    if (messages.length > 0) {
      scrollToBottom();
    }
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (isTyping) {
      scrollToBottom();
    }
  }, [isTyping, scrollToBottom]);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [handleScroll]);

  return { chatContainerRef, scrollToBottom, scrollToMessage };
};