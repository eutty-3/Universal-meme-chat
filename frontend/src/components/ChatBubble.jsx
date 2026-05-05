import React from 'react';
import { motion } from 'framer-motion';
import { Check, CheckCheck, Clock } from 'lucide-react';

const ChatBubble = ({ message, theme, isTyping = false }) => {
  const isUser = message.sender === 'user';
  const themeColors = theme.colors;

  const getStatusIcon = () => {
    switch (message.status) {
      case 'sent':
        return <Check size={12} className="ml-1" />;
      case 'delivered':
        return <CheckCheck size={12} className="ml-1" />;
      case 'seen':
        return <CheckCheck size={12} className="ml-1 text-blue-500" />;
      default:
        return null;
    }
  };

  if (isTyping) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
      >
        <div className={`${theme.bubbleStyle} px-4 py-2 max-w-[70%]`}
          style={{
            backgroundColor: isUser ? themeColors.userBubble : themeColors.otherBubble,
            color: themeColors.text,
          }}
        >
          <div className="flex space-x-1">
            <span className="animate-bounce">.</span>
            <span className="animate-bounce delay-100">.</span>
            <span className="animate-bounce delay-200">.</span>
          </div>
          <span className="text-xs ml-2" style={{ color: themeColors.timeText }}>typing...</span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: isUser ? 20 : -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: 'spring', damping: 12 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-3`}
    >
      {!isUser && message.profilePic && (
        <img
          src={message.profilePic}
          alt={message.name}
          className="w-8 h-8 rounded-full mr-2 object-cover"
        />
      )}
      
      <div className="flex flex-col max-w-[70%]">
        {!isUser && message.name && (
          <span className="text-xs ml-2 mb-1" style={{ color: themeColors.timeText }}>
            {message.name}
          </span>
        )}
        
        <div className={`${theme.bubbleStyle} px-4 py-2 relative group`}
          style={{
            backgroundColor: isUser ? themeColors.userBubble : themeColors.otherBubble,
            color: themeColors.text,
            boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
          }}
        >
          <p className="text-sm leading-relaxed">{message.text}</p>
          
          <div className="flex items-center justify-end mt-1 space-x-1">
            <span className="text-xs" style={{ color: themeColors.timeText }}>
              {message.timestamp}
            </span>
            {isUser && getStatusIcon()}
          </div>
        </div>
      </div>
      
      {isUser && message.profilePic && (
        <img
          src={message.profilePic}
          alt={message.name}
          className="w-8 h-8 rounded-full ml-2 object-cover"
        />
      )}
    </motion.div>
  );
};

export default ChatBubble;