// Sample friends list
const friendsList = [
    { name: 'Alice Wilson', handle: '@alicew', avatar: 'https://via.placeholder.com/60/3498db', mutual: 142 },
    { name: 'Bob Johnson', handle: '@bobj', avatar: 'https://via.placeholder.com/60/e74c3c', mutual: 89 },
    { name: 'Carol Smith', handle: '@carols', avatar: 'https://via.placeholder.com/60/2ecc71', mutual: 234 },
    { name: 'David Lee', handle: '@davidl', avatar: 'https://via.placeholder.com/60/f39c12', mutual: 156 },
    { name: 'Eve Davis', handle: '@eved', avatar: 'https://via.placeholder.com/60/9b59b6', mutual: 78 },
    { name: 'Frank Brown', handle: '@frankb', avatar: 'https://via.placeholder.com/60/1abc9c', mutual: 203 }
];

function loadFriendsList() {
    const container = document.getElementById('friends-list');
    if (!container) return;

    container.innerHTML = friendsList.map(friend => `
        <div class="friend-item" style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: white; border-radius: 8px; margin-bottom: 12px; border: 1px solid var(--border-color);">
            <div style="display: flex; gap: 12px; flex: 1;">
                <img src="${friend.avatar}" alt="${friend.name}" style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover;">
                <div>
                    <div style="font-weight: 700; font-size: 15px;">${friend.name}</div>
                    <div style="color: var(--text-secondary); font-size: 13px;">${friend.handle}</div>
                    <div style="color: var(--text-secondary); font-size: 12px;">${friend.mutual} mutual friends</div>
                </div>
            </div>
            <div style="display: flex; gap: 8px;">
                <button class="btn-primary" style="padding: 8px 16px; font-size: 13px;">Message</button>
                <button class="btn-secondary" style="padding: 8px 16px; font-size: 13px;">Remove</button>
            </div>
        </div>
    `).join('');
}

function filterFriends(query) {
    const filtered = friendsList.filter(friend =>
        friend.name.toLowerCase().includes(query.toLowerCase()) ||
        friend.handle.toLowerCase().includes(query.toLowerCase())
    );

    const container = document.getElementById('friends-list');
    if (filtered.length === 0) {
        container.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">No friends found</div>';
    } else {
        const html = filtered.map(friend => `
            <div class="friend-item" style="display: flex; justify-content: space-between; align-items: center; padding: 16px; background: white; border-radius: 8px; margin-bottom: 12px; border: 1px solid var(--border-color);">
                <div style="display: flex; gap: 12px; flex: 1;">
                    <img src="${friend.avatar}" alt="${friend.name}" style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover;">
                    <div>
                        <div style="font-weight: 700; font-size: 15px;">${friend.name}</div>
                        <div style="color: var(--text-secondary); font-size: 13px;">${friend.handle}</div>
                        <div style="color: var(--text-secondary); font-size: 12px;">${friend.mutual} mutual friends</div>
                    </div>
                </div>
                <div style="display: flex; gap: 8px;">
                    <button class="btn-primary" style="padding: 8px 16px; font-size: 13px;">Message</button>
                    <button class="btn-secondary" style="padding: 8px 16px; font-size: 13px;">Remove</button>
                </div>
            </div>
        `).join('');
        container.innerHTML = html;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    loadFriendsList();

    // Search functionality
    const searchInput = document.getElementById('friends-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filterFriends(e.target.value);
        });
    }
});
