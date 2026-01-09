// Groups page JavaScript
document.addEventListener('DOMContentLoaded', () => {
    loadGroups();
    setupSearch();
});

async function loadGroups() {
    const groupsGrid = document.getElementById('groupsGrid');

    // Show loading state
    groupsGrid.innerHTML = `
        <div class="loading-state">
            <div class="loader"></div>
            <p>Loading groups...</p>
        </div>
    `;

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
                <a href="register.html" class="btn btn-primary" style="margin-top: 1.5rem;">Register Your First Group</a>
            </div>
        `;
        return;
    }

    groupsGrid.innerHTML = groups.map((group, index) => `
        <div class="group-card" style="animation-delay: ${index * 0.1}s;">
            <div class="group-header">
                <div class="group-avatar gradient-bg-${(index % 4) + 1}">👥</div>
                <div class="group-info">
                    <h3>${escapeHtml(group.name || 'Unnamed Group')}</h3>
                    <p>ID: ${escapeHtml(group.groupId || 'N/A')}</p>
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

function setupSearch() {
    const searchInput = document.getElementById('searchGroups');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            const groupCards = document.querySelectorAll('.group-card');

            groupCards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
