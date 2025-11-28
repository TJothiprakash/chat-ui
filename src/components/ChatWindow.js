import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { websocketService } from '../services/websocket';
import { apiService } from '../services/api';

const ChatWindow = () => {
  const { chatId } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [chatInfo, setChatInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (chatId) {
      loadChatHistory();
      connectToChatWebSocket();
    }

    return () => {
      // Cleanup WebSocket subscriptions when component unmounts
    };
  }, [chatId]);

  const connectToChatWebSocket = () => {
    // Subscribe to real-time messages for this specific chat
    const unsubscribeMessage = websocketService.subscribe('new_message', (data) => {
      if (data.chatId === chatId) {
        setMessages(prevMessages => [...prevMessages, data.message]);
        scrollToBottom();
      }
    });

    // Subscribe to message status updates
    const unsubscribeStatus = websocketService.subscribe('message_status', (data) => {
      if (data.chatId === chatId) {
        setMessages(prevMessages => 
          prevMessages.map(msg => 
            msg.id === data.messageId 
              ? { ...msg, status: data.status }
              : msg
          )
        );
      }
    });

    // Store cleanup functions
    return () => {
      unsubscribeMessage();
      unsubscribeStatus();
    };
  };

  const loadChatHistory = async () => {
    try {
      setLoading(true);
      const chatData = await apiService.getChatHistory(chatId);
      setMessages(chatData.messages || []);
      setChatInfo({
        id: chatData.id,
        userName: chatData.userName,
        userId: chatData.userId,
        avatar: chatData.avatar,
        isOnline: chatData.isOnline
      });
    } catch (error) {
      console.error('Failed to load chat history:', error);
      // For demo purposes, use mock data
      setMessages([
        {
          id: '1',
          senderId: 'current-user',
          content: 'Hey there!',
          timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
          status: 'delivered'
        },
        {
          id: '2',
          senderId: chatId,
          content: 'Hi! How are you?',
          timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
          status: 'delivered'
        },
        {
          id: '3',
          senderId: 'current-user',
          content: 'I\'m doing great! Thanks for asking.',
          timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
          status: 'delivered'
        }
      ]);
      setChatInfo({
        id: chatId,
        userName: 'John Doe',
        userId: chatId,
        avatar: 'https://via.placeholder.com/40/4CAF50/ffffff?text=JD',
        isOnline: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || sending) return;

    const messageText = newMessage.trim();
    setNewMessage('');
    setSending(true);

    try {
      // Send message via API
      const sentMessage = await apiService.sendMessage(chatId, messageText);
      
      // Add message to local state immediately for better UX
      const tempMessage = {
        id: sentMessage.id || `temp-${Date.now()}`,
        senderId: 'current-user',
        content: messageText,
        timestamp: sentMessage.timestamp || new Date().toISOString(),
        status: 'sending'
      };

      setMessages(prevMessages => [...prevMessages, tempMessage]);
      scrollToBottom();

      // Send via WebSocket for real-time delivery
      websocketService.send({
        type: 'send_message',
        chatId: chatId,
        message: messageText
      });

    } catch (error) {
      console.error('Failed to send message:', error);
      // Add failed message indicator
      const failedMessage = {
        id: `failed-${Date.now()}`,
        senderId: 'current-user',
        content: messageText,
        timestamp: new Date().toISOString(),
        status: 'failed'
      };
      setMessages(prevMessages => [...prevMessages, failedMessage]);
    } finally {
      setSending(false);
    }
  };

  const scrollToBottom = () => {
    setTimeout(() => {
      const chatContainer = document.querySelector('.messages-container');
      if (chatContainer) {
        chatContainer.scrollTop = chatContainer.scrollHeight;
      }
    }, 100);
  };

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) { // Less than 1 minute
      return 'now';
    } else if (diff < 3600000) { // Less than 1 hour
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (date.toDateString() === now.toDateString()) { // Same day
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'sending':
        return '⏳';
      case 'sent':
        return '✓';
      case 'delivered':
        return '✓✓';
      case 'failed':
        return '❌';
      default:
        return '';
    }
  };

  if (loading) {
    return (
      <div className="chat-window-container">
        <div className="loading">Loading chat...</div>
      </div>
    );
  }

  return (
    <div className="chat-window-container">
      <div className="chat-header">
        <button className="back-button" onClick={() => navigate('/')}>
          ←
        </button>
        {chatInfo && (
          <div className="chat-user-info">
            <div className="chat-avatar">
              <img src={chatInfo.avatar} alt={chatInfo.userName} />
              {chatInfo.isOnline && <div className="online-indicator"></div>}
            </div>
            <div className="chat-user-details">
              <h2>{chatInfo.userName}</h2>
              <span className="user-status">
                {chatInfo.isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="messages-container">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.senderId === 'current-user' ? 'sent' : 'received'}`}
          >
            <div className="message-content">
              <p>{message.content}</p>
              <div className="message-meta">
                <span className="message-time">
                  {formatMessageTime(message.timestamp)}
                </span>
                {message.senderId === 'current-user' && (
                  <span className="message-status">
                    {getStatusIcon(message.status)}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <form className="message-input-container" onSubmit={handleSendMessage}>
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="message-input"
          disabled={sending}
        />
        <button 
          type="submit" 
          className="send-button"
          disabled={!newMessage.trim() || sending}
        >
          {sending ? '⏳' : '➤'}
        </button>
      </form>
    </div>
  );
};

export default ChatWindow;
