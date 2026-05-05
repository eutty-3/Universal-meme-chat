import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, Clock, Check, CheckCheck, User, Image as ImageIcon, Smile } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';

const ChatEditor = ({ messages, setMessages, onAddTyping }) => {
  const [newMessage, setNewMessage] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedMessageId, setSelectedMessageId] = useState(null);

  const addMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: Date.now().toString(),
      text: newMessage,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      profilePic: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
      name: 'You',
    };
    
    setMessages([...messages, newMsg]);
    setNewMessage('');
    setShowEmojiPicker(false);
  };

  const deleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  const startEdit = (message) => {
    setEditingId(message.id);
    setEditingText(message.text);
  };

  const saveEdit = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, text: editingText } : msg
    ));
    setEditingId(null);
    setEditingText('');
  };

  const toggleSender = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { 
        ...msg, 
        sender: msg.sender === 'user' ? 'other' : 'user',
        name: msg.sender === 'user' ? 'Friend' : 'You',
        profilePic: msg.sender === 'user' 
          ? 'https://api.dicebear.com/7.x/avataaars/svg?seed=Friend'
          : 'https://api.dicebear.com/7.x/avataaars/svg?seed=User'
      } : msg
    ));
  };

  const updateStatus = (id, status) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, status } : msg
    ));
  };

  const addEmoji = (emoji, messageId) => {
    if (messageId) {
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, text: msg.text + emoji.emoji } : msg
      ));
      setSelectedMessageId(null);
    } else {
      setNewMessage(newMessage + emoji.emoji);
    }
    setShowEmojiPicker(false);
  };

  const addTypingIndicator = () => {
    onAddTyping();
  };

  return (
    <div className="h-full flex flex-col glass-morphism rounded-2xl p-4">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gradient">Chat Editor</h3>
        <p className="text-xs text-gray-600 dark:text-gray-400">Create your conversation</p>
      </div>

      <div className="flex-1 overflow-y-auto mb-4 space-y-2">
        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-white/50 dark:bg-gray-800/50 rounded-lg p-3"
            >
              {editingId === message.id ? (
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                    className="flex-1 px-2 py-1 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700"
                    autoFocus
                  />
                  <button
                    onClick={() => saveEdit(message.id)}
                    className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-semibold text-sm">{message.name}</span>
                        <span className="text-xs text-gray-500">{message.timestamp}</span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <span className="text-xs text-gray-500">Status:</span>
                        <button
                          onClick={() => updateStatus(message.id, 'sent')}
                          className={`p-1 rounded ${message.status === 'sent' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                        >
                          <Check size={12} />
                        </button>
                        <button
                          onClick={() => updateStatus(message.id, 'delivered')}
                          className={`p-1 rounded ${message.status === 'delivered' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                        >
                          <CheckCheck size={12} />
                        </button>
                        <button
                          onClick={() => updateStatus(message.id, 'seen')}
                          className={`p-1 rounded ${message.status === 'seen' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                        >
                          <CheckCheck size={12} className="text-blue-500" />
                        </button>
                      </div>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => toggleSender(message.id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                        title="Toggle sender"
                      >
                        <User size={14} />
                      </button>
                      <button
                        onClick={() => setSelectedMessageId(message.id)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                        title="Add emoji"
                      >
                        <Smile size={14} />
                      </button>
                      <button
                        onClick={() => startEdit(message)}
                        className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        onClick={() => deleteMessage(message.id)}
                        className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded text-red-500"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {showEmojiPicker && (
        <div className="absolute bottom-20 right-4 z-50">
          <EmojiPicker onEmojiClick={(emoji) => addEmoji(emoji, selectedMessageId)} />
        </div>
      )}

      <div className="space-y-2">
        <div className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-gray-800/50 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="px-3 py-2 bg-yellow-500 text-white rounded-xl hover:bg-yellow-600 transition"
          >
            <Smile size={20} />
          </button>
          <button
            onClick={addMessage}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:opacity-90 transition"
          >
            <Plus size={20} />
          </button>
        </div>
        <button
          onClick={addTypingIndicator}
          className="w-full px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-xl hover:bg-gray-300 dark:hover:bg-gray-600 transition text-sm"
        >
          Add Typing Indicator...
        </button>
      </div>
    </div>
  );
};

export default ChatEditor;