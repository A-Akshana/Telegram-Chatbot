// Dashboard page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardData();
    startRealtimeUpdates();
    animateCounters();
});

// Load dashboard statistics
async function loadDashboardData() {
    try {
        const response = await fetch('/api/dashboard');
        const data = await response.json();

        updateDashboardStats(data);
        addWelcomeActivity();
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        updateDashboardStats({
            activeGroups: 0,
            totalMessages: 0,
            botStatus: 'Active',
            activeUsers: 0
        });
    }
}

// Update dashboard statistics
function updateDashboardStats(data) {
    updateCounter('activeGroups', data.activeGroups || 0);
    updateCounter('totalMessages', data.totalMessages || 0);
    updateCounter('activeUsers', data.activeUsers || 0);

    const statusElement = document.getElementById('botStatus');
    if (statusElement) {
        statusElement.textContent = data.botStatus || 'Active';
    }
}

// Animate counters
function updateCounter(id, target) {
    const element = document.getElementById(id);
    if (!element) return;

    const duration = 1500;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || '0');
        updateCounterElement(counter, target);
    });
}

function updateCounterElement(element, target) {
    const duration = 1500;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Activity feed
function addActivityItem(icon, title, description) {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;

    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item';

    activityItem.innerHTML = `
        <div class="activity-icon gradient-bg-${Math.floor(Math.random() * 4) + 1}">${icon}</div>
        <div class="activity-content">
            <p class="activity-title">${title}</p>
            <p class="activity-time">${description}</p>
        </div>
    `;

    activityList.insertBefore(activityItem, activityList.firstChild);

    // Keep only last 10 activities
    while (activityList.children.length > 10) {
        activityList.removeChild(activityList.lastChild);
    }
}

function addWelcomeActivity() {
    setTimeout(() => {
        addActivityItem('👋', 'Welcome!', 'Dashboard loaded successfully');
    }, 500);

    setTimeout(() => {
        addActivityItem('📊', 'Real-time Monitoring', 'Automatic updates every 30 seconds');
    }, 1500);
}

// Real-time updates
function startRealtimeUpdates() {
    // Update dashboard every 30 seconds
    setInterval(() => {
        loadDashboardData();
    }, 30000);
}

// Notification system
function showNotification(message, type = 'info') {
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
        border-radius: 0.75rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        font-weight: 600;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animations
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
