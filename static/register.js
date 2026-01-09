// Register page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {
    const generateTokenForm = document.getElementById('generateTokenForm');
    if (generateTokenForm) {
        generateTokenForm.addEventListener('submit', handleTokenGeneration);
    }
}

async function handleTokenGeneration(e) {
    e.preventDefault();

    const projectName = document.getElementById('projectName').value;
    const managerName = document.getElementById('managerName').value;

    // Show loading state
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="loading">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
        Generating...
    `;
    submitBtn.disabled = true;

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
            showNotification('Token generated successfully!', 'success');
        } else {
            showNotification('Failed to generate token', 'error');
        }
    } catch (error) {
        console.error('Error generating token:', error);
        showNotification('Error generating token', 'error');
    } finally {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

function displayToken(token) {
    const tokenResult = document.getElementById('tokenResult');
    const generatedToken = document.getElementById('generatedToken');

    generatedToken.textContent = token;
    tokenResult.classList.remove('hidden');

    // Scroll to token result
    tokenResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
    
    .loading {
        animation: spin 1s linear infinite;
    }
    
    @keyframes spin {
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
