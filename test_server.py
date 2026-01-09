"""
Simple test server to verify the web UI without running the full bot.
This is for testing purposes only.
"""
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import os

app = Flask(__name__, static_folder='static', static_url_path='/static')
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route("/")
def index():
    return app.send_static_file('index.html')

@app.route("/<page>.html")
def pages(page):
    try:
        return app.send_static_file(f'{page}.html')
    except:
        return app.send_static_file('index.html')

@app.route("/api/dashboard")
def dashboard_stats():
    return jsonify({
        'activeGroups': 3,
        'totalMessages': 15420,
        'botStatus': 'Active',
        'activeUsers': 127,
        'mutesCount': 5,
        'warningsCount': 12
    })

@app.route("/api/groups")
def get_groups():
    return jsonify({
        'success': True,
        'groups': [
            {
                'groupId': '-1001234567890',
                'name': 'Tech Community',
                'manager': 'Admin',
                'memberCount': 150,
                'messageCount': 5420,
                'status': 'Active'
            },
            {
                'groupId': '-1009876543210',
                'name': 'Gaming Squad',
                'manager': 'GameMaster',
                'memberCount': 89,
                'messageCount': 3200,
                'status': 'Active'
            },
            {
                'groupId': '-1001122334455',
                'name': 'Music Lovers',
                'manager': 'DJ Mike',
                'memberCount': 234,
                'messageCount': 6800,
                'status': 'Active'
            }
        ]
    })

@app.route("/api/register-token", methods=['POST'])
def register_token():
    data = request.get_json()
    import uuid
    token = str(uuid.uuid4())
    return jsonify({
        'success': True,
        'token': token,
        'projectName': data.get('projectName', 'Test Project')
    })

@app.route("/api/bot-status")
def bot_status():
    return jsonify({
        'status': 'online',
        'activeGroups': 3,
        'totalProjects': 5,
        'uptime': 'Running',
        'lastUpdate': '2026-01-10T03:51:00'
    })

@app.route("/api/activity")
def activity_feed():
    return jsonify({
        'success': True,
        'activities': [
            {
                'type': 'mute',
                'userId': 12345,
                'timestamp': '2026-01-10T03:45:00',
                'description': 'User muted for 2 hours'
            },
            {
                'type': 'warning',
                'userId': 67890,
                'count': 1,
                'timestamp': '2026-01-10T03:40:00',
                'description': 'User warned for spam'
            }
        ]
    })

@app.route("/generate", methods=['POST'])
def generate():
    data = request.get_json()
    user_message = data.get('text', '')
    
    # Mock response
    responses = [
        "Hello! I'm Groove Bot. How can I assist you today?",
        "That's a great question! Let me help you with that.",
        "I can help you manage your Telegram groups efficiently!",
        "Feel free to ask me anything about group management.",
        "I'm here to make group administration easier for you!"
    ]
    
    import random
    response = random.choice(responses)
    
    return jsonify({
        'status': 'ok',
        'response': response
    })

if __name__ == '__main__':
    print("🚀 Starting Groove Bot Test Server...")
    print("📍 Server running at: http://localhost:5000")
    print("🌐 Open your browser and navigate to the URL above")
    print("\n💡 This is a test server with mock data for UI verification.\n")
    app.run(debug=True, host='0.0.0.0', port=5000)
