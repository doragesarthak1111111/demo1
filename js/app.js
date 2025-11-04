const samplePosts = [
    {
        id: 1,
        author: {
            name: 'John Doe',
            handle: '@johndoe',
            avatar: 'https://via.placeholder.com/48/3498db'
        },
        content: 'Just launched my new project! Really excited about the possibilities. 🚀',
        image: 'https://via.placeholder.com/600x300/3498db',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 234,
        comments: 45,
        shares: 12,
        liked: false
    },
    {
        id: 2,
        author: {
            name: 'Jane Smith',
            handle: '@janesmith',
            avatar: 'https://via.placeholder.com/48/e74c3c'
        },
        content: 'Beautiful sunset at the beach today. Nature is amazing! 🌅',
        image: 'https://via.placeholder.com/600x300/e74c3c',
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        likes: 512,
        comments: 78,
        shares: 25,
        liked: false
    },
    {
        id: 3,
        author: {
            name: 'Tech Daily',
            handle: '@techdaily',
            avatar: 'https://via.placeholder.com/48/2ecc71'
        },
        content: 'New breakthrough in AI technology announced today. The future is here! 🤖',
        image: 'https://via.placeholder.com/600x300/2ecc71',
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        likes: 1250,
        comments: 340,
        shares: 567,
        liked: false
    }
];

const trendingTopics = [
    { tag: '#WebDevelopment', posts: 125000, trending: 'Trending Worldwide' },
    { tag: '#JavaScript', posts: 98750, trending: 'Trending Worldwide' },
    { tag: '#DesignTrends', posts: 87500, trending: 'Trending Today' },
    { tag: '#ReactJS', posts: 76000, trending: 'Trending Today' },
    { tag: '#FrontendDev', posts: 65000, trending: 'Trending This Hour' }
];

const suggestedFriends = [
    { name: 'Sarah Wilson', handle: '@sarahwilson', avatar: 'https://via.placeholder.com/40/9b59b6' },
    { name: 'Mike Johnson', handle: '@mikej', avatar: 'https://via.placeholder.com/40/f39c12' },
    { name: 'Emma Davis', handle: '@emmadavis', avatar: 'https://via.placeholder.com/40/e67e22' },
    { name: 'Alex Brown', handle: '@alexbrown', avatar: 'https://via.placeholder.com/40/1abc9c' }
];

const onlineFriends = [
    { name: 'Chris Lee', handle: '@chrislee', avatar: 'https://via.placeholder.com/40/3498db' },
    { name: 'Lisa Wang', handle: '@lisawang', avatar: 'https://via.placeholder.com/40/e74c3c' },
    { name: 'Tom Harris', handle: '@tomharris', avatar: 'https://via.placeholder.com/40/f39c12' }
];

// ==================== Global Variables ====================
let currentUser = {
    name: 'Your Name',
    handle: '@yourname',
    avatar: 'https://via.placeholder.com/48'
};

// ==================== Initialize App ====================
document.addEventListener('DOMContentLoaded', () => {
    renderPosts();
    renderTrendingTopics();
    renderFriendSuggestions();
    renderOnlineFriends();
    setupEventListeners();
});

// ==================== Event Listeners ====================
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('nav-search');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }

    // Close modals on overlay click
    document.addEventListener('click', (e) => {
        if (e.target.id === 'post-modal') {
            closePostModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            const textarea = document.getElementById('post-content');
            if (textarea && !document.getElementById('post-modal').classList.contains('hidden')) {
                createPost();
            }
        }
        if (e.key === 'Escape') {
            closePostModal();
        }
    });
}

// ==================== Post Functions ====================
function renderPosts() {
    const postsFeed = document.getElementById('posts-feed');
    if (!postsFeed) return;

    postsFeed.innerHTML = samplePosts.map(post => `
        <div class="post-card">
            <div class="post-header">
                <div class="post-author-info">
                    <img src="${post.author.avatar}" alt="${post.author.name}" class="avatar">
                    <div class="post-author-details">
                        <div class="post-author-name">${post.author.name}</div>
                        <div class="post-author-handle">${post.author.handle} • <span class="post-time">${getTimeAgo(post.timestamp)}</span></div>
                    </div>
                </div>
                <button class="post-menu-btn" onclick="showPostMenu(event)">⋯</button>
            </div>
            <div class="post-content">${post.content}</div>
            ${post.image ? `<img src="${post.image}" alt="Post image" class="post-image" onclick="viewFullImage(this)">` : ''}
            <div class="post-stats">
                <span>${post.likes} Likes</span>
                <span>${post.comments} Comments</span>
                <span>${post.shares} Shares</span>
            </div>
            <div class="post-actions">
                <button class="post-action-btn" onclick="likePost(${post.id})">
                    <span>${post.liked ? '❤️' : '🤍'}</span> Like
                </button>
                <button class="post-action-btn" onclick="commentPost(${post.id})">
                    💬 Comment
                </button>
                <button class="post-action-btn" onclick="sharePost(${post.id})">
                    ↗️ Share
                </button>
            </div>
        </div>
    `).join('');
}

function openPostModal(type) {
    const modal = document.getElementById('post-modal');
    if (modal) {
        modal.classList.remove('hidden');
        const textarea = document.getElementById('post-content');
        if (textarea) textarea.focus();
    }
}

function closePostModal() {
    const modal = document.getElementById('post-modal');
    if (modal) {
        modal.classList.add('hidden');
        document.getElementById('post-content').value = '';
        document.getElementById('media-preview').innerHTML = '';
    }
}

function createPost() {
    const content = document.getElementById('post-content').value.trim();
    
    if (!content) {
        showToast('Please write something!', 'error');
        return;
    }

    const newPost = {
        id: samplePosts.length + 1,
        author: currentUser,
        content: content,
        image: null,
        timestamp: new Date(),
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
    };

    samplePosts.unshift(newPost);
    renderPosts();
    closePostModal();
    showToast('Post created successfully! 🎉', 'success');
}

function handleFileUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            const preview = document.getElementById('media-preview');
            preview.innerHTML = `<img src="${e.target.result}" style="max-width: 100%; border-radius: 8px; margin-top: 12px;">`;
        };
        reader.readAsDataURL(file);
    }
}

function likePost(postId) {
    const post = samplePosts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        renderPosts();
        showToast(post.liked ? 'Post liked! ❤️' : 'Like removed', 'success');
    }
}

function commentPost(postId) {
    showToast('Comment feature coming soon! 💬', 'success');
}

function sharePost(postId) {
    showToast('Post shared! ↗️', 'success');
}

function showPostMenu(event) {
    showToast('Post options menu coming soon!');
}

function viewFullImage(img) {
    showToast('Full image viewer coming soon!');
}

function addFeeling() {
    showToast('Feeling selector coming soon!');
}

function addLocation() {
    showToast('Location selector coming soon!');
}

// ==================== Trending Topics ====================
function renderTrendingTopics() {
    const container = document.getElementById('trending-topics');
    if (!container) return;

    container.innerHTML = trendingTopics.map(topic => `
        <div class="trending-item">
            <div class="trending-item-title">${topic.tag}</div>
            <div class="trending-item-stats">${topic.trending}</div>
            <div class="trending-item-stats">${formatNumber(topic.posts)} posts</div>
        </div>
    `).join('');
}

// ==================== Friend Suggestions ====================
function renderFriendSuggestions() {
    const container = document.getElementById('friend-suggestions');
    if (!container) return;

    container.innerHTML = suggestedFriends.map(friend => `
        <div class="suggestion-item">
            <img src="${friend.avatar}" alt="${friend.name}" class="suggestion-avatar">
            <div class="suggestion-info">
                <div class="suggestion-name">${friend.name}</div>
                <div class="suggestion-handle">${friend.handle}</div>
            </div>
            <button class="btn-add-friend" onclick="addFriend('${friend.name}')">+</button>
        </div>
    `).join('');
}

function addFriend(name) {
    showToast(`Friend request sent to ${name}! 👥`);
}

// ==================== Online Friends ====================
function renderOnlineFriends() {
    const container = document.getElementById('online-friends');
    if (!container) return;

    container.innerHTML = onlineFriends.map(friend => `
        <div class="online-friend-item">
            <div class="online-indicator">
                <img src="${friend.avatar}" alt="${friend.name}" class="avatar" style="width: 36px; height: 36px;">
            </div>
            <div style="flex: 1; min-width: 0;">
                <div style="font-weight: 600; font-size: 13px;">${friend.name}</div>
                <div style="font-size: 12px; color: var(--text-secondary);">Active now</div>
            </div>
        </div>
    `).join('');
}

// ==================== Search Functionality ====================
function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (!query) {
        renderPosts();
        return;
    }

    const filtered = samplePosts.filter(post => 
        post.content.toLowerCase().includes(query) ||
        post.author.name.toLowerCase().includes(query) ||
        post.author.handle.toLowerCase().includes(query)
    );

    const postsFeed = document.getElementById('posts-feed');
    if (filtered.length === 0) {
        postsFeed.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">No results found</div>';
    } else {
        postsFeed.innerHTML = filtered.map(post => `
            <div class="post-card">
                <div class="post-header">
                    <div class="post-author-info">
                        <img src="${post.author.avatar}" alt="${post.author.name}" class="avatar">
                        <div class="post-author-details">
                            <div class="post-author-name">${post.author.name}</div>
                            <div class="post-author-handle">${post.author.handle}</div>
                        </div>
                    </div>
                </div>
                <div class="post-content">${highlightSearchTerm(post.content, query)}</div>
            </div>
        `).join('');
    }
}

function highlightSearchTerm(text, term) {
    const regex = new RegExp(`(${term})`, 'gi');
    return text.replace(regex, '<mark style="background: yellow; padding: 2px;">$1</mark>');
}

// ==================== Utility Functions ====================
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = `toast ${type}`;
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    }
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    
    return date.toLocaleDateString();
}

function formatNumber(num) {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
}

function debounce(func, delay) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        showToast('Logged out successfully! 👋');
        setTimeout(() => {
            // Redirect to login page (create login.html)
            window.location.href = 'login.html';
        }, 1500);
    }
}
