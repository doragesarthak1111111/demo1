function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active from all buttons
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    const tab = document.getElementById(tabName + '-tab');
    if (tab) {
        tab.classList.add('active');
    }

    // Add active to clicked button
    event.target.classList.add('active');
}

function openEditProfileModal() {
    const modal = document.getElementById('edit-profile-modal');
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeEditProfileModal() {
    const modal = document.getElementById('edit-profile-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

function saveProfileChanges() {
    const name = document.getElementById('edit-name').value;
    const bio = document.getElementById('edit-bio').value;
    
    if (!name.trim()) {
        showToast('Name cannot be empty!', 'error');
        return;
    }

    // Update current user
    currentUser.name = name;
    
    closeEditProfileModal();
    showToast('Profile updated successfully! ✓');
    
    // Update profile display
    document.querySelector('.profile-name').textContent = name;
}

function editCoverPhoto() {
    showToast('Cover photo upload coming soon! 📷');
}

function editProfilePicture() {
    showToast('Profile picture upload coming soon! 📷');
}

// Load friend preview on profile
function loadFriendPreview() {
    const container = document.getElementById('friends-preview');
    if (!container) return;

    const friends = [
        { name: 'Alice Wilson', avatar: 'https://via.placeholder.com/100/3498db' },
        { name: 'Bob Johnson', avatar: 'https://via.placeholder.com/100/e74c3c' },
        { name: 'Carol Smith', avatar: 'https://via.placeholder.com/100/2ecc71' },
        { name: 'David Lee', avatar: 'https://via.placeholder.com/100/f39c12' },
        { name: 'Eve Davis', avatar: 'https://via.placeholder.com/100/9b59b6' },
        { name: 'Frank Brown', avatar: 'https://via.placeholder.com/100/1abc9c' }
    ];

    container.innerHTML = friends.map(friend => `
        <div class="friend-card">
            <img src="${friend.avatar}" alt="${friend.name}" class="friend-avatar">
            <div class="friend-name">${friend.name}</div>
        </div>
    `).join('');
}

// Load all friends grid
function loadAllFriends() {
    const container = document.getElementById('all-friends-grid');
    if (!container) return;

    const allFriends = [];
    for (let i = 1; i <= 12; i++) {
        allFriends.push({
            name: `Friend ${i}`,
            avatar: `https://via.placeholder.com/120/${Math.floor(Math.random() * 16777215).toString(16)}`
        });
    }

    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(150px, 1fr))';
    container.style.gap = '16px';

    container.innerHTML = allFriends.map(friend => `
        <div class="friend-card" style="text-align: center; padding: 16px; background: white; border-radius: 8px; cursor: pointer; transition: all 0.3s;">
            <img src="${friend.avatar}" alt="${friend.name}" class="friend-avatar" style="width: 100px; height: 100px; margin-bottom: 8px;">
            <div class="friend-name" style="font-weight: 600;">${friend.name}</div>
            <button class="btn-primary" style="width: 100%; margin-top: 8px; padding: 8px; font-size: 12px;">Remove</button>
        </div>
    `).join('');
}

// Load photos grid
function loadAllPhotos() {
    const container = document.getElementById('all-photos-grid');
    if (!container) return;

    container.style.display = 'grid';
    container.style.gridTemplateColumns = 'repeat(auto-fill, minmax(200px, 1fr))';
    container.style.gap = '12px';

    let photosHtml = '';
    for (let i = 1; i <= 12; i++) {
        const color = ['3498db', 'e74c3c', '2ecc71', 'f39c12'][Math.floor(Math.random() * 4)];
        photosHtml += `<img src="https://via.placeholder.com/200/${color}" alt="Photo" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; cursor: pointer; transition: all 0.3s;">`;
    }

    container.innerHTML = photosHtml;
}

// Load videos grid
function loadAllVideos() {
    const container = document.getElementById('all-videos-grid');
    if (!container) return;

    container.innerHTML = '<div style="text-align: center; padding: 40px; color: var(--text-secondary);">No videos uploaded yet</div>';
}

document.addEventListener('DOMContentLoaded', () => {
    loadFriendPreview();
    loadAllFriends();
    loadAllPhotos();
    loadAllVideos();
});

