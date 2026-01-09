# 🚀 Groove Bot - Quick Start Guide

## Fastest Way to See the UI

### Option 1: Test Server (No Configuration Needed) ⚡

```bash
# Navigate to project directory
cd "c:\Users\ANUKA\Desktop\New folder (4)\groove-bot"

# Run test server
python test_server.py
```

Then open in browser: **http://localhost:5000**

> ✅ **Best for**: Testing the UI, seeing the design, no database required
> 
> ⚠️ Uses mock data - perfect for demonstration!

---

### Option 2: Full Application (Requires Configuration) 🔧

#### Step 1: Configure Environment

Create a `.env` file:
```env
BOT_TOKEN=your_bot_token_from_botfather
MONGODB_URI=mongodb://localhost:27017/groove_bot
URL=https://your-webhook-url.com
ADMIN_CHAT_ID=your_telegram_user_id
```

#### Step 2: Update config.py

Make sure `config.py` loads from `.env`:
```python
import os
from dotenv import load_dotenv

load_dotenv()

BOT_TOKEN = os.getenv('BOT_TOKEN')
MONGODB_URI = os.getenv('MONGODB_URI')
URL = os.getenv('URL')
ADMIN_CHAT_ID = os.getenv('ADMIN_CHAT_ID')
```

#### Step 3: Run Application

```bash
python main.py
```

Then open: **http://localhost:8000**

---

## 📱 What You'll See

### Dashboard Tab
- Real-time statistics
- Active groups count
- Messages processed
- Bot status
- Recent activity feed

### Register Bot Tab
- Generate registration tokens
- Copy token to clipboard
- Step-by-step instructions

### Groups Tab
- View registered groups
- Member counts
- Message statistics
- Group status

### Chat Tab
- Interactive chat interface
- Send messages to bot
- Receive AI responses

---

## 🎨 Features to Try

1. **Generate a Token**
   - Go to "Register Bot"
   - Enter any project name
   - Click "Generate Token"
   - See the token and instructions

2. **Try the Chat**
   - Go to "Chat" tab
   - Type a message
   - See bot response
   - Watch typing indicator

3. **View Dashboard**
   - See statistics cards
   - Watch for updates
   - Check activity feed

---

## 💡 Tips

- **Navigation**: Click tabs at top to switch sections
- **Dark Mode**: Built-in, no toggle needed
- **Responsive**: Resize browser to see mobile view
- **Auto-refresh**: Dashboard updates every 30 seconds

---

## 🔧 Troubleshooting

### Port Already in Use
If port 5000 is busy:
```python
# Edit test_server.py, change last line:
app.run(debug=True, host='0.0.0.0', port=5001)
```

### CSS Not Loading
- Make sure you're running the server
- Don't open HTML file directly in browser
- Use `http://localhost:5000` URL

### Module Not Found
```bash
pip install flask flask-cors
```

---

## ✨ That's It!

Your Groove Bot web interface is ready to use! 🎉

For full production deployment instructions, see [`README.md`](file:///c:/Users/ANUKA/Desktop/New%20folder%20(4)/groove-bot/README.md)
