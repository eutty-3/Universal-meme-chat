class ChatProject {
  constructor(data) {
    this.id = data.id || this.generateId();
    this.name = data.name || 'Untitled Chat';
    this.messages = data.messages || [];
    this.theme = data.theme || 'whatsapp';
    this.createdAt = data.createdAt || new Date().toISOString();
    this.updatedAt = data.updatedAt || new Date().toISOString();
    this.metadata = {
      totalMessages: this.messages.length,
      lastEdited: this.updatedAt,
      exportCount: data.metadata?.exportCount || 0,
      isPublic: data.metadata?.isPublic || false,
      tags: data.metadata?.tags || [],
    };
    this.settings = {
      showTimestamps: data.settings?.showTimestamps !== false,
      showStatus: data.settings?.showStatus !== false,
      typingDelay: data.settings?.typingDelay || 2000,
      storyModeSpeed: data.settings?.storyModeSpeed || 3000,
      ...data.settings,
    };
    this.watermark = {
      text: 'Mock Chat • For Fun',
      position: data.watermark?.position || 'bottom-right',
      opacity: data.watermark?.opacity || 0.5,
    };
  }

  generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  addMessage(message) {
    const newMessage = {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
      ...message,
    };
    this.messages.push(newMessage);
    this.updateMetadata();
    return newMessage;
  }

  updateMessage(messageId, updates) {
    const index = this.messages.findIndex(m => m.id === messageId);
    if (index !== -1) {
      this.messages[index] = { ...this.messages[index], ...updates };
      this.updateMetadata();
      return this.messages[index];
    }
    return null;
  }

  deleteMessage(messageId) {
    const index = this.messages.findIndex(m => m.id === messageId);
    if (index !== -1) {
      this.messages.splice(index, 1);
      this.updateMetadata();
      return true;
    }
    return false;
  }

  updateMetadata() {
    this.metadata.totalMessages = this.messages.length;
    this.metadata.lastEdited = new Date().toISOString();
    this.updatedAt = new Date().toISOString();
  }

  incrementExportCount() {
    this.metadata.exportCount += 1;
    this.updatedAt = new Date().toISOString();
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      messages: this.messages,
      theme: this.theme,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      metadata: this.metadata,
      settings: this.settings,
      watermark: this.watermark,
    };
  }

  // Static method to validate message
  static validateMessage(message) {
    const required = ['text', 'sender'];
    for (const field of required) {
      if (!message[field]) {
        throw new Error(`Missing required field: ${field}`);
      }
    }
    if (!['user', 'other'].includes(message.sender)) {
      throw new Error('Sender must be either "user" or "other"');
    }
    return true;
  }

  // Static method to create from JSON
  static fromJSON(json) {
    return new ChatProject(json);
  }

  // Clone project
  clone(newName = null) {
    const cloneData = this.toJSON();
    cloneData.id = this.generateId();
    cloneData.name = newName || `${this.name} (Copy)`;
    cloneData.createdAt = new Date().toISOString();
    cloneData.metadata.exportCount = 0;
    return new ChatProject(cloneData);
  }

  // Get statistics
  getStats() {
    const userMessages = this.messages.filter(m => m.sender === 'user');
    const otherMessages = this.messages.filter(m => m.sender === 'other');
    const statusCounts = {
      sent: this.messages.filter(m => m.status === 'sent').length,
      delivered: this.messages.filter(m => m.status === 'delivered').length,
      seen: this.messages.filter(m => m.status === 'seen').length,
    };
    
    return {
      total: this.messages.length,
      userCount: userMessages.length,
      otherCount: otherMessages.length,
      statusCounts,
      averageLength: this.messages.reduce((sum, m) => sum + m.text.length, 0) / this.messages.length || 0,
      createdAt: this.createdAt,
      lastEdited: this.updatedAt,
    };
  }

  // Batch operations
  addMultipleMessages(messages) {
    messages.forEach(msg => this.addMessage(msg));
    return this.messages;
  }

  clearAllMessages() {
    this.messages = [];
    this.updateMetadata();
  }

  // Search messages
  searchMessages(query) {
    const lowerQuery = query.toLowerCase();
    return this.messages.filter(m => 
      m.text.toLowerCase().includes(lowerQuery) ||
      m.name?.toLowerCase().includes(lowerQuery)
    );
  }

  // Filter messages by sender
  filterBySender(sender) {
    return this.messages.filter(m => m.sender === sender);
  }

  // Update theme with validation
  updateTheme(themeId, availableThemes) {
    if (availableThemes.includes(themeId)) {
      this.theme = themeId;
      this.updatedAt = new Date().toISOString();
      return true;
    }
    return false;
  }

  // Export for different formats
  exportForJSON() {
    return JSON.stringify(this.toJSON(), null, 2);
  }

  exportForText() {
    let output = `${this.name}\n`;
    output += `${'='.repeat(this.name.length)}\n\n`;
    this.messages.forEach(msg => {
      const sender = msg.sender === 'user' ? 'You' : msg.name || 'Friend';
      output += `[${msg.timestamp}] ${sender}: ${msg.text}\n`;
    });
    return output;
  }
}

export default ChatProject;