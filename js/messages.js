const conversations = [
    {
        id: 1,
        name: 'Alice Wilson',
        avatar: 'https://via.placeholder.com/48/3498db',
        lastMessage: 'Hey! How are you?',
        timestamp: new Date(Date.now() - 5 * 60 * 1000),
        unread: true,
        messages: [
            { sender: 'Alice', text: 'Hey! How are you?', time: '5m ago', isMine: false },
            { sender: 'You', text: 'I\'m doing great!', time: '4m ago', isMine: true },
            { sender: 'Alice', text: 'That\'s great to hear!', time: '1m ago', isMine: false }
        ]
    },
    {
        id: 2,
        name: 'Bob Johnson',
        avatar: 'https://via.placeholder.com/48/e74c3c',
        lastMessage: 'See you tomorrow!',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        unread: false,
        messages: []
    },
    {
        id: 3,
        name: 'Carol Smith',
        avatar: 'https://via.placeholder.com/48/2ecc71',
        lastMessage: 'Thanks for the help!',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        unread: true,
        messages: []
    }
];

function loadConversations() {
    const container = document.getElementById('conversations-list');
    if (!container) return;

    container.innerHTML = conversations.map(conv => `
        <div class="conversation-item" style="padding: 12px; border-bottom: 1px solid var(--border-color); cursor: pointer; display: flex; gap: 12px; align-items: center; background: ${conv.unread ? 'rgba(30, 144, 255, 0.05)' : 'white'}; transition: all 0.3s;" onclick="openConversation(${conv.id})">
            <img src="${conv.avatar}" alt="${conv.name}" style="width: 48px; height: 48px; border-radius: 50%; object-fit: cover;">
            <div style="flex: 1; min-width: 0;">
                <div style="font-weight: ${conv.unread ? '700' : '600'}; font-size: 14px;">${conv.name}</div>
                <div style="font-size: 13px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${conv.lastMessage}</div>
            </div>
            <div style="font-size: 12px; color: var(--text-secondary);">${getTimeAgo(conv.timestamp)}</div>
        </div>
    `).join('');
}

function openConversation(id) {
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;

    const thread = document.getElementById('messages-thread');
    if (thread) {
        thread.innerHTML = conv.messages.map(msg => `
            <div style="display: flex; justify-content: ${msg.isMine ? 'flex-end' : 'flex-start'}; margin-bottom: 12px;">
                <div style="max-width: 70%; padding: 12px 16px; border-radius: 16px; background: ${msg.isMine ? 'var(--primary-color)' : 'var(--secondary-color)'}; color: ${msg.isMine ? 'white' : 'var(--text-primary)'};">
                    <div>${msg.text}</div>
                    <div style="font-size: 11px; margin-top: 4px; opacity: 0.7;">${msg.time}</div>
                </div>
            </div>
        `).join('');
        
        thread.scrollTop = thread.scrollHeight;
    }

    // Mark as read
    conv.unread = false;
    loadConversations();
}

function sendMessage() {
    const input = document.getElementById('message-input');
    if (!input || !input.value.trim()) return;

    const message = input.value.trim();
    const thread = document.getElementById('messages-thread');

    if (thread) {
        thread.innerHTML += `
            <div style="display: flex; justify-content: flex-end; margin-bottom: 12px;">
                <div style="max-width: 70%; padding: 12px 16px; border-radius: 16px; background: var(--primary-color); color: white;">
                    <div>${message}</div>
                    <div style="font-size: 11px; margin-top: 4px; opacity: 0.7;">now</div>
                </div>
            </div>
        `;
        thread.scrollTop = thread.scrollHeight;
    }

    input.value = '';
    showToast('Message sent! 💬');
}

document.addEventListener('DOMContentLoaded', () => {
    loadConversations();

    const sendBtn = document.querySelector('button[onclick="sendMessage()"]');
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    const input = document.getElementById('message-input');
    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
});
