# 🎵 Groove Bot - Complete Telegram Group Management System

A powerful and feature-rich Telegram bot with a stunning web interface for group management, moderation, and AI-powered chat capabilities.

![Python](https://img.shields.io/badge/Python-3.10+-blue.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.111+-green.svg)
![Telegram](https://img.shields.io/badge/Telegram-Bot_API-blue.svg)

## ✨ Features

### 🤖 Telegram Bot Features
- **Admin Operations**
  - Pin/Unpin messages
  - Mute/Unmute users with custom durations
  - Kick users from groups
  - Delete inappropriate messages
  - Warn users with tracking system
  
- **Smart Moderation**
  - Profanity filter
  - Rate limiting protection
  - Auto-moderation capabilities
  - Welcome messages for new members

- **AI-Powered Chat**
  - Intelligent conversation capabilities
  - Context-aware responses
  - RAG (Retrieval Augmented Generation) support
  - Memory management for ongoing conversations

### 🌐 Web Interface Features
- **Stunning Dashboard**
  - Real-time statistics and metrics
  - Active groups monitoring
  - User activity tracking
  - Bot status overview

- **Bot Management**
  - Easy registration token generation
  - Group management interface
  - Configuration controls
  - Activity feed

- **Interactive Chat**
  - Direct chat with the bot
  - Real-time message exchange
  - Beautiful UI with animations

## 🚀 Quick Start

### Prerequisites
- Python 3.10 or higher
- MongoDB database
- Telegram Bot Token (from [@BotFather](https://t.me/botfather))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd groove-bot
   ```

2. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   BOT_TOKEN=your_telegram_bot_token
   MONGODB_URI=your_mongodb_connection_string
   URL=your_webhook_url
   ADMIN_CHAT_ID=your_telegram_user_id
   ```

4. **Configure the bot**
   Update `config.py` with your settings:
   ```python
   BOT_TOKEN = os.getenv('BOT_TOKEN')
   MONGODB_URI = os.getenv('MONGODB_URI')
   URL = os.getenv('URL')
   ADMIN_CHAT_ID = os.getenv('ADMIN_CHAT_ID')
   ```

5. **Run the application**
   ```bash
   python main.py
   ```
   or for production:
   ```bash
   uvicorn main:create_app --host 0.0.0.0 --port 8000
   ```

6. **Access the web interface**
   Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

## 📖 Usage Guide

### Setting Up the Bot in a Telegram Group

1. **Generate Registration Token**
   - Navigate to the web interface
   - Go to "Register Bot" section
   - Fill in project name and manager name
   - Click "Generate Token"
   - Copy the generated token

2. **Add Bot to Group**
   - Add the bot to your Telegram group
   - Make the bot an admin with necessary permissions:
     - Delete messages
     - Ban users
     - Pin messages
     - Manage chat

3. **Register the Bot**
   - In your Telegram group, send:
     ```
     /register <your_token>
     ```
   - The bot will confirm successful registration

### Admin Commands

All admin commands require admin privileges in the group:

- `/kick` - Kick a user (reply to their message)
- `/mute [hours] [reason]` - Mute a user (default: 1 hour)
- `/unmute` - Unmute a user
- `/warn [message]` - Warn a user
- `/delete` - Delete a message (reply to it)
- `/pin` - Pin a message (reply to it)
- `/unpin` - Unpin a message (reply to it)
- `/register <token>` - Register bot in a group
- `/unregister <token>` - Unregister bot from a group

### Using the Web Interface

#### Dashboard
- View real-time statistics
- Monitor active groups
- Track bot activity
- See recent actions

#### Register Bot
- Generate registration tokens
- View registration instructions
- Manage bot instances

#### Groups
- View all registered groups
- Monitor group statistics
- Track member counts
- View message activity

#### Chat
- Test bot responses
- Direct interaction
- Real-time messaging

## 🎨 Web UI Preview

The web interface features:
- **Modern Design** with glassmorphism effects
- **Vibrant Gradients** throughout the interface
- **Smooth Animations** for better UX
- **Responsive Layout** for all devices
- **Dark Mode** by default
- **Real-time Updates** every 30 seconds

## 🏗️ Project Structure

```
groove-bot/
├── main.py                 # Main application entry point
├── api_routes.py          # API endpoints for web interface
├── admin_operations.py    # Admin command handlers
├── message_handler.py     # Message processing logic
├── chatbot_functions.py   # AI chat functionality
├── greeting.py            # Welcome message handler
├── auto_mod.py           # Auto-moderation features
├── database.py           # Database configuration
├── config.py             # Configuration settings
├── pinecone_config.py    # Vector database config
├── static/
│   ├── index.html        # Main web interface
│   ├── style.css         # Styling with modern design
│   └── script.js         # Frontend functionality
├── requirements.txt      # Python dependencies
└── README.md            # This file
```

## 🛠️ Technologies Used

### Backend
- **FastAPI** - Modern web framework
- **Flask** - Traditional web framework for routes
- **python-telegram-bot** - Telegram Bot API wrapper
- **MongoDB** - NoSQL database
- **Pinecone** - Vector database for AI
- **Google Gemini** - AI language model
- **LangChain** - LLM framework

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with glassmorphism
- **Vanilla JavaScript** - No frameworks needed
- **Google Fonts** - Inter font family

## 🔒 Security Features

- Rate limiting to prevent spam
- Profanity filtering
- Admin-only command execution
- Automated message validation
- CORS protection
- Input sanitization

## 📊 Database Collections

- `projects` - Bot registrations and configurations
- `mutes` - Muted users tracking
- `warnings` - User warnings history
- Additional collections for chat memory and analytics

## 🚀 Deployment

### Using Uvicorn
```bash
uvicorn main:create_app --host 0.0.0.0 --port 8000 --workers 4
```

### Using Gunicorn
```bash
gunicorn main:wsgi --bind 0.0.0.0:8000 --workers 4 --worker-class uvicorn.workers.UvicornWorker
```

### Using Docker
```dockerfile
FROM python:3.10-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:create_app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for Telegram group management

## 🙏 Acknowledgments

- Telegram Bot API team
- FastAPI team
- python-telegram-bot contributors
- Open source community

---

**Note**: Make sure to configure your webhook URL properly and ensure your bot has the necessary permissions in Telegram groups before deployment.
