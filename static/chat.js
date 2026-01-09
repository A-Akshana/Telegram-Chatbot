// Chat page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    addWelcomeMessage();
});

function setupEventListeners() {
    const chatForm = document.getElementById('chatForm');
    if (chatForm) {
        chatForm.addEventListener('submit', handleChatSubmit);
    }
}

async function handleChatSubmit(e) {
    e.preventDefault();

    const chatInput = document.getElementById('chatInput');
    const message = chatInput.value.trim();

    if (!message) return;

    // Add user message to chat
    addChatMessage(message, 'user');
    chatInput.value = '';

    // Show typing indicator
    const typingId = showTypingIndicator();

    try {
        const response = await fetch('/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                user: 'web_user',
                text: message,
                chat_id: 'web_chat'
            })
        });

        const data = await response.json();

        // Remove typing indicator
        removeTypingIndicator(typingId);

        if (data.status === 'ok') {
            addChatMessage(data.response, 'bot');
        } else {
            addChatMessage('Sorry, I encountered an error. Please try again.', 'bot');
        }
    } catch (error) {
        console.error('Error sending message:', error);
        removeTypingIndicator(typingId);
        addChatMessage('Sorry, I could not connect to the server.', 'bot');
    }
}

function addChatMessage(text, sender) {
    const chatMessages = document.getElementById('chatMessages');

    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}-message`;

    const avatar = sender === 'user' ? '👤' : '🤖';
    const gradientClass = sender === 'user' ? 'gradient-bg-3' : 'gradient-bg-1';
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    messageDiv.innerHTML = `
        <div class="message-avatar ${gradientClass}">${avatar}</div>
        <div class="message-bubble">
            <div class="message-content">
                <p>${escapeHtml(text)}</p>
            </div>
            <div class="message-time">${time}</div>
        </div>
    `;

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chatMessages');

    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message bot-message';
    typingDiv.id = 'typing-indicator';

    typingDiv.innerHTML = `
        <div class="message-avatar gradient-bg-1">🤖</div>
        <div class="message-bubble">
            <div class="message-content">
                <p class="loading">Typing<span class="typing-dots">...</span></p>
            </div>
        </div>
    `;

    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Add typing animation
    const style = document.createElement('style');
    style.textContent = `
        .typing-dots {
            animation: blink 1.5s infinite;
        }
        @keyframes blink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
        }
    `;
    if (!document.querySelector('#typing-animation')) {
        style.id = 'typing-animation';
        document.head.appendChild(style);
    }

    return 'typing-indicator';
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}

function addWelcomeMessage() {
    setTimeout(() => {
        addChatMessage("Hello! 👋 I'm Groove Bot. How can I help you today?", 'bot');
    }, 500);
}

function sendQuickMessage(message) {
    const chatInput = document.getElementById('chatInput');
    chatInput.value = message;
    chatInput.focus();

    // Trigger submit
    const chatForm = document.getElementById('chatForm');
    chatForm.dispatchEvent(new Event('submit'));
}

function clearChat() {
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.innerHTML = `
        <div class="chat-date">Today</div>
    `;
    addWelcomeMessage();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
