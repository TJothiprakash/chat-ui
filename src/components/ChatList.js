import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { websocketService } from '../services/websocket';
import { apiService } from '../services/api';

const ChatList = () => {
  const navigate = useNavigate();
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Connect to WebSocket
    websocketService.connect();

    // Subscribe to WebSocket events
    const unsubscribeChatUpdate = websocketService.subscribe('chat_update', (data) => {
      // Update chat list when new message received
      setChats(prevChats => {
        const updatedChats = prevChats.map(chat => 
          chat.id === data.chatId 
            ? { ...chat, lastMessage: data.message, timestamp: data.timestamp }
            : chat
        );
        return updatedChats.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
      });
    });

    const unsubscribeUserStatus = websocketService.subscribe('user_status', (data) => {
      // Handle user online/offline status updates
      setChats(prevChats => 
        prevChats.map(chat => 
          chat.userId === data.userId 
            ? { ...chat, isOnline: data.isOnline }
            : chat
        )
      );
    });

    // Load chat list from API
    loadChatList();

    // Cleanup on unmount
    return () => {
      unsubscribeChatUpdate();
      unsubscribeUserStatus();
    };
  }, []);

  const loadChatList = async () => {
    try {
      setLoading(true);
      const chatList = await apiService.getChatList();
      setChats(chatList);
      setError(null);
    } catch (err) {
      console.error('Failed to load chat list:', err);
      setError('Failed to load chat list');
      // For demo purposes, use mock data
      setChats([
        {
          id: '1',
          userId: 'user1',
          userName: 'John Doe',
          lastMessage: 'Hey, how are you?',
          timestamp: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
          isOnline: true,
          avatar: 'https://via.placeholder.com/40/4CAF50/ffffff?text=JD'
        },
        {
          id: '2',
          userId: 'user2',
          userName: 'Jane Smith',
          lastMessage: 'See you tomorrow!',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          isOnline: false,
          avatar: 'https://via.placeholder.com/40/2196F3/ffffff?text=JS'
        },
        {
          id: '3',
          userId: 'user3',
          userName: 'Mike Johnson',
          lastMessage: 'Thanks for the help',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          isOnline: true,
          avatar: 'https://via.placeholder.com/40/FF9800/ffffff?text=MJ'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'now';
    if (minutes < 60) return `${minutes}m`;
    if (hours < 24) return `${hours}h`;
    return `${days}d`;
  };

  const handleChatClick = (chatId) => {
    navigate(`/chat/${chatId}`);
  };

  const handleProfileClick = () => {
    navigate('/profile');
  };

  if (loading) {
    return (
      <div className="chat-list-container">
        <div className="chat-list-header">
          <h1>Chats</h1>
          <div className="profile-avatar" onClick={handleProfileClick}>
            <img src="https://via.placeholder.com/40/607D8B/ffffff?text=U" alt="Profile" />
          </div>
        </div>
        <div className="loading">Loading chats...</div>
      </div>
    );
  }

  return (
    <div className="chat-list-container">
      <div className="chat-list-header">
        <h1>Chats</h1>
        <div className="profile-avatar" onClick={handleProfileClick}>
          <img src="https://via.placeholder.com/40/607D8B/ffffff?text=U" alt="Profile" />
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="chat-list">
        {chats.map((chat) => (
          <div 
            key={chat.id} 
            className="chat-item"
            onClick={() => handleChatClick(chat.id)}
          >
            <div className="chat-avatar">
              <img src={chat.avatar} alt={chat.userName} />
              {chat.isOnline && <div className="online-indicator"></div>}
            </div>
            <div className="chat-info">
              <div className="chat-header">
                <h3 className="chat-name">{chat.userName}</h3>
                <span className="chat-time">{formatTime(chat.timestamp)}</span>
              </div>
              <p className="chat-last-message">{chat.lastMessage}</p>
            </div>
          </div>
        ))}
      </div>

      {chats.length === 0 && !loading && (
        <div className="no-chats">
          <p>No chats found. Start a conversation!</p>
        </div>
      )}
    </div>
  );
};

export default ChatList;
