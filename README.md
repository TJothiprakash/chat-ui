# Realtime Chat UI

A modern React-based realtime chat application with WebSocket support and HTTP API integration.

## Features

- **Chat List Page**: Displays all conversations with profile avatars and last message previews
- **Individual Chat Windows**: Real-time messaging interface with message status indicators
- **Profile Page**: User profile management with editing capabilities
- **WebSocket Integration**: Real-time updates for messages and user status
- **HTTP API Integration**: Fetch chat lists and chat history
- **Responsive Design**: Optimized for desktop and mobile devices
- **No Authentication**: Clean interface without login (ready for future auth integration)

## Tech Stack

- **Frontend**: React 18
- **Routing**: React Router DOM
- **Styling**: Custom CSS with responsive design
- **Real-time Communication**: WebSocket
- **API Communication**: Fetch API

## Project Structure

```
chat-ui/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── ChatList.js       # Chat list with profile avatar
│   │   ├── ChatWindow.js     # Individual chat interface
│   │   └── Profile.js        # User profile page
│   ├── services/
│   │   ├── api.js           # HTTP API service
│   │   └── websocket.js     # WebSocket service
│   ├── App.js               # Main app component with routing
│   ├── App.css             # Main stylesheet
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
└── package.json
```

## Setup and Installation

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables** (optional):
   Create a `.env` file in the root directory:
   ```
   REACT_APP_API_URL=http://localhost:3001
   REACT_APP_WEBSOCKET_URL=ws://localhost:3001
   ```

3. **Start Development Server**:
   ```bash
   npm start
   ```

   The application will be available at `http://localhost:3000`

## Usage

### Chat List Page (`/`)
- Shows all available chats with user avatars
- Profile avatar in top-right corner (clickable)
- Click any chat to navigate to chat window
- WebSocket connection automatically established
- HTTP API calls to fetch chat data

### Chat Window (`/chat/:chatId`)
- Real-time messaging interface
- Back button to return to chat list
- Message input with send functionality
- Message status indicators (sending, sent, delivered, failed)
- Online/offline status display

### Profile Page (`/profile`)
- User profile information display
- Edit mode for profile updates
- Profile avatar management
- Status selection (Available, Busy, Away, etc.)
- Additional actions (change password, privacy settings, sign out)

## WebSocket Events

The application listens for these WebSocket events:
- `chat_update`: Updates chat list with new messages
- `user_status`: Updates user online/offline status
- `new_message`: Real-time message delivery
- `message_status`: Message delivery status updates

## API Endpoints

Expected API endpoints (to be implemented in backend):
- `GET /api/chats` - Fetch chat list
- `GET /api/chats/:chatId` - Fetch specific chat history
- `POST /api/chats/:chatId/messages` - Send a message

## Mock Data

The application includes fallback mock data for demonstration purposes when API calls fail, ensuring you can test the interface immediately.

## Responsive Design

- Mobile-first approach
- Optimized for screens 320px and up
- Touch-friendly interface elements
- Scalable typography and spacing

## Future Enhancements

- Authentication and user management
- File and image sharing
- Push notifications
- Message search functionality
- Chat group management
- Emoji support
- Dark/light theme toggle

## Development

### Building for Production
```bash
npm run build
```

### Testing
```bash
npm test
```

## Dependencies

- react: ^18.2.0
- react-dom: ^18.2.0
- react-router-dom: ^6.3.0
- react-scripts: 5.0.1

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
