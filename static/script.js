// Navigation
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    loadDashboardData();
    setupEventListeners();
    startRealtimeUpdates();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Remove active class from all links and sections
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));

            // Add active class to clicked link and corresponding section
            link.classList.add('active');
            const sectionId = link.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// Dashboard Functions
async function loadDashboardData() {
    try {
        const response = await fetch('/api/dashboard');
        const data = await response.json();

        updateDashboardStats(data);
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        // Set default values if API fails
        updateDashboardStats({
            activeGroups: 0,
            totalMessages: 0,
            botStatus: 'Active',
            activeUsers: 0
        });
    }
}

function updateDashboardStats(data) {
    document.getElementById('activeGroups').textContent = data.activeGroups || 0;
    document.getElementById('totalMessages').textContent = formatNumber(data.totalMessages || 0);
    document.getElementById('botStatus').textContent = data.botStatus || 'Active';
    document.getElementById('activeUsers').textContent = data.activeUsers || 0;
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function addActivityItem(icon, title, description) {
    const activityList = document.getElementById('activityList');

    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';
    activityItem.style.animation = 'fadeIn 0.4s ease-in-out';

    activityItem.innerHTML = `
        <div class="activity-icon">${icon}</div>
        <div class="activity-content">
            <p><strong>${title}</strong></p>
            <p class="activity-time">${description}</p>
        </div>
    `;

    activityList.insertBefore(activityItem, activityList.firstChild);

    // Keep only last 10 activities
    while (activityList.children.length > 10) {
        activityList.removeChild(activityList.lastChild);
    }
}

// Token Generation
function setupEventListeners() {
    const generateTokenForm = document.getElementById('generateTokenForm');
    if (generateTokenForm) {
        generateTokenForm.addEventListener('submit', handleTokenGeneration);
    }

    const chatForm = document.getElementById('chatForm');
    if (chatForm) {
        chatForm.addEventListener('submit', handleChatSubmit);
    }

    loadGroups();
}

async function handleTokenGeneration(e) {
    e.preventDefault();

    const projectName = document.getElementById('projectName').value;
    const managerName = document.getElementById('managerName').value;

    try {
        const response = await fetch('/api/register-token', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                projectName,
                managerName
            })
        });

        const data = await response.json();

        if (data.success) {
            displayToken(data.token);
            addActivityItem('🎫', 'Token Generated', `New registration token created for ${projectName}`);
        } else {
            showNotification('Failed to generate token', 'error');
        }
    } catch (error) {
        console.error('Error generating token:', error);
        showNotification('Error generating token', 'error');
    }
}

function displayToken(token) {
    const tokenResult = document.getElementById('tokenResult');
    const generatedToken = document.getElementById('generatedToken');

    generatedToken.textContent = token;
    tokenResult.classList.remove('hidden');
}

function copyToken() {
    const tokenText = document.getElementById('generatedToken').textContent;
    navigator.clipboard.writeText(tokenText).then(() => {
        showNotification('Token copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy token:', err);
        showNotification('Failed to copy token', 'error');
    });
}

// Groups Management
async function loadGroups() {
    try {
        const response = await fetch('/api/groups');
        const data = await response.json();

        displayGroups(data.groups || []);
    } catch (error) {
        console.error('Error loading groups:', error);
        displayGroups([]);
    }
}

function displayGroups(groups) {
    const groupsGrid = document.getElementById('groupsGrid');

    if (groups.length === 0) {
        groupsGrid.innerHTML = `
            <div class="empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                <p>No groups registered yet</p>
            </div>
        `;
        return;
    }

    groupsGrid.innerHTML = groups.map(group => `
        <div class="group-card">
            <div class="group-header">
                <div class="group-avatar">👥</div>
                <div class="group-info">
                    <h3>${group.name || 'Unnamed Group'}</h3>
                    <p>ID: ${group.groupId || 'N/A'}</p>
                </div>
            </div>
            <div class="group-stats">
                <div class="group-stat">
                    <span>Members</span>
                    <strong>${group.memberCount || 0}</strong>
                </div>
                <div class="group-stat">
                    <span>Messages</span>
                    <strong>${formatNumber(group.messageCount || 0)}</strong>
                </div>
                <div class="group-stat">
                    <span>Status</span>
                    <strong style="color: #4ade80;">${group.status || 'Active'}</strong>
                </div>
            </div>
        </div>
    `).join('');
}

// Chat Functions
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

    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            <p>${escapeHtml(text)}</p>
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
        <div class="message-avatar">🤖</div>
        <div class="message-content">
            <p class="loading">Typing...</p>
        </div>
    `;

    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return 'typing-indicator';
}

function removeTypingIndicator(id) {
    const indicator = document.getElementById(id);
    if (indicator) {
        indicator.remove();
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Notifications
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #4ade80, #22c55e)' :
            type === 'error' ? 'linear-gradient(135deg, #f87171, #ef4444)' :
                'linear-gradient(135deg, #667eea, #764ba2)'};
        color: white;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Real-time Updates
function startRealtimeUpdates() {
    // Update dashboard every 30 seconds
    setInterval(() => {
        loadDashboardData();
        loadGroups();
    }, 30000);
}

// Add slide animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize with a welcome activity
setTimeout(() => {
    addActivityItem('👋', 'Welcome!', 'Dashboard loaded successfully');
}, 1000);
