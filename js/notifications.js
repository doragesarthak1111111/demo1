const notifications = [
    { id: 1, type: 'like', user: 'Alice Wilson', action: 'liked your post', avatar: 'https://via.placeholder.com/40/3498db', time: '5m ago', read: false },
    { id: 2, type: 'comment', user: 'Bob Johnson', action: 'commented on your post', avatar: 'https://via.placeholder.com/40/e74c3c', time: '2h ago', read: false },
    { id: 3, type: 'friend', user: 'Carol Smith', action: 'sent you a friend request', avatar: 'https://via.placeholder.com/40/2ecc71', time: '1d ago', read: false },
    { id: 4, type: 'message', user: 'David Lee', action: 'sent you a message', avatar: 'https://via.placeholder.com/40/f39c12', time: '2d ago', read: true },
    { id: 5, type: 'follow', user: 'Eve Davis', action: 'started following you', avatar: 'https://via.placeholder.com/40/9b59b6', time: '3d ago', read: true }
];

function loadNotifications() {
    const container = document.getElementById('notifications-list');
    if (!container) return;

    container.innerHTML = notifications.map(notif => `
        <div class="notification-item" style="padding: 16px; border-bottom: 1px solid var(--border-color); display: flex; gap: 12px; background: ${notif.read ? 'white' : 'rgba(30, 144, 255, 0.05)'}; align-items: flex-start;">
            <img src="${notif.avatar}" alt="${notif.user}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;">
            <div style="flex: 1;">
                <div style="font-size: 14px;"><strong>${notif.user}</strong> ${notif.action}</div>
                <div style="font-size: 12px; color: var(--text-secondary);">${notif.time}</div>
            </div>
            <button class="btn-secondary" style="padding: 6px 12px; font-size: 12px;" onclick="acceptNotification(${notif.id})">${notif.type === 'friend' ? 'Accept' : 'View'}</button>
        </div>
    `).join('');
}

function acceptNotification(id) {
    showToast('Action completed! ✓');
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        loadNotifications();
    }
}

function markAllAsRead() {
    notifications.forEach(n => n.read = true);
    loadNotifications();
    showToast('All notifications marked as read! ✓');
}

function clearAllNotifications() {
    notifications.length = 0;
    loadNotifications();
    showToast('All notifications cleared! 🗑️');
}

document.addEventListener('DOMContentLoaded', () => {
    loadNotifications();
});
