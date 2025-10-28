// Pet Community JavaScript

// Sample data
let posts = [
    {
        id: 1,
        type: 'lost',
        title: 'Lost Golden Retriever - Max',
        description: 'Our beloved Golden Retriever Max went missing this morning around 8 AM. He was last seen in Central Park near the playground. Max is very friendly and responds to his name.',
        author: 'Sarah Johnson',
        authorId: 1,
        timestamp: new Date('2024-10-17T08:30:00'),
        image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400',
        petDetails: {
            name: 'Max',
            type: 'dog',
            breed: 'Golden Retriever',
            age: '3 years'
        },
        location: 'Central Park, New York',
        contactInfo: '(555) 123-4567',
        comments: [
            {
                id: 1,
                author: 'Mike Chen',
                text: 'I saw a Golden Retriever near the lake this morning around 9 AM. Hope this helps!',
                timestamp: new Date('2024-10-17T10:15:00')
            }
        ],
        likes: 12,
        shares: 3
    },
    {
        id: 2,
        type: 'adoption',
        title: 'Adorable Kittens Looking for Forever Homes',
        description: 'We have 4 beautiful kittens (8 weeks old) that are ready for adoption. They are litter trained, vaccinated, and absolutely adorable. Looking for loving families to give them wonderful homes.',
        author: 'Emma Davis',
        authorId: 2,
        timestamp: new Date('2024-10-16T14:20:00'),
        image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400',
        petDetails: {
            name: 'Kittens',
            type: 'cat',
            breed: 'Mixed',
            age: '8 weeks'
        },
        location: 'Brooklyn, NY',
        contactInfo: 'emma.davis@email.com',
        comments: [
            {
                id: 1,
                author: 'Lisa Anderson',
                text: 'They are so cute! Are they still available?',
                timestamp: new Date('2024-10-16T16:30:00')
            },
            {
                id: 2,
                author: 'Emma Davis',
                text: 'Yes! 2 are still available. Please contact me for more details.',
                timestamp: new Date('2024-10-16T17:00:00')
            }
        ],
        likes: 24,
        shares: 8
    },
    {
        id: 3,
        type: 'found',
        title: 'Found Small Brown Dog Near Main Street',
        description: 'Found this little guy wandering around Main Street. He seems well-cared for and is probably someone\'s beloved pet. No collar but he\'s very friendly and well-trained.',
        author: 'John Wilson',
        authorId: 3,
        timestamp: new Date('2024-10-15T11:45:00'),
        image: 'https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=400',
        petDetails: {
            name: 'Unknown',
            type: 'dog',
            breed: 'Mixed breed',
            age: 'Young adult'
        },
        location: 'Main Street, Downtown',
        contactInfo: '(555) 987-6543',
        comments: [],
        likes: 8,
        shares: 15
    },
    {
        id: 4,
        type: 'general',
        title: 'Best Dog Parks in the City?',
        description: 'Just moved to the city with my energetic Border Collie. Looking for recommendations for the best dog parks where she can run and play with other dogs. Any suggestions?',
        author: 'Alex Rodriguez',
        authorId: 4,
        timestamp: new Date('2024-10-14T09:30:00'),
        image: 'https://images.unsplash.com/photo-1551717743-49959800b1f6?w=400',
        petDetails: {
            name: 'Luna',
            type: 'dog',
            breed: 'Border Collie',
            age: '2 years'
        },
        location: 'Manhattan',
        contactInfo: 'alex.rodriguez@email.com',
        comments: [
            {
                id: 1,
                author: 'Sarah Johnson',
                text: 'Central Park has great off-leash areas! Luna would love it there.',
                timestamp: new Date('2024-10-14T11:20:00')
            },
            {
                id: 2,
                author: 'Mike Chen',
                text: 'Prospect Park in Brooklyn is amazing too. Very spacious!',
                timestamp: new Date('2024-10-14T13:45:00')
            }
        ],
        likes: 15,
        shares: 5
    }
];

let currentUser = {
    id: 5,
    name: 'Current User',
    email: 'user@email.com'
};

let currentPost = null;
let currentChatUser = null;
let displayedPosts = 4;
let filteredPosts = [...posts];

// Chat messages storage
let chatMessages = {
    1: [
        {
            id: 1,
            senderId: 1,
            senderName: 'Sarah Johnson',
            message: 'Hi! I saw your message about Max. Thank you so much for helping!',
            timestamp: new Date('2024-10-17T12:30:00'),
            isOwn: false
        }
    ]
};

// Initialize community page
document.addEventListener('DOMContentLoaded', function() {
    initializeCommunity();
    setupPostTypeChange();
});

function initializeCommunity() {
    displayPosts();
    updateCommunityStats();
    setupAuthNavbar();
}

function setupAuthNavbar() {
    const authContainer = document.getElementById('navbar-auth');
    if (authContainer) {
        authContainer.innerHTML = `
            <a class="navbar-item" href="login.html">
                <span class="icon">
                    <i class="fas fa-sign-in-alt"></i>
                </span>
                <span>Login</span>
            </a>
            <a class="navbar-item" href="register.html">
                <span class="icon">
                    <i class="fas fa-user-plus"></i>
                </span>
                <span>Register</span>
            </a>
        `;
    }
}

function displayPosts() {
    const container = document.getElementById('postsContainer');
    if (!container) return;

    container.innerHTML = '';

    if (filteredPosts.length === 0) {
        container.innerHTML = '<div class="notification is-light">No posts found matching your criteria.</div>';
        return;
    }

    const postsToShow = filteredPosts.slice(0, displayedPosts);
    
    postsToShow.forEach(post => {
        const postElement = createPostElement(post);
        container.appendChild(postElement);
    });

    // Update load more button visibility
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = filteredPosts.length > displayedPosts ? 'block' : 'none';
    }
}

function createPostElement(post) {
    const postDiv = document.createElement('div');
    postDiv.className = 'card post-card mb-4';
    
    const typeClass = getPostTypeClass(post.type);
    const typeIcon = getPostTypeIcon(post.type);
    const timeAgo = formatTimeAgo(post.timestamp);
    
    postDiv.innerHTML = `
        <div class="card-content">
            <div class="media">
                <div class="media-left">
                    <span class="icon is-large ${typeClass}">
                        <i class="${typeIcon} fa-2x"></i>
                    </span>
                </div>
                <div class="media-content">
                    <p class="title is-4">${post.title}</p>
                    <p class="subtitle is-6">
                        by <strong>${post.author}</strong>
                        <span class="tag ${getPostTypeTagClass(post.type)} ml-2">
                            ${capitalizeFirst(post.type)}
                        </span>
                    </p>
                    <p class="post-meta">
                        <span class="icon">
                            <i class="fas fa-clock"></i>
                        </span>
                        ${timeAgo}
                        ${post.location ? `<span class="ml-3"><span class="icon"><i class="fas fa-map-marker-alt"></i></span> ${post.location}</span>` : ''}
                    </p>
                </div>
            </div>

            ${post.image ? `
                <div class="content">
                    <img src="${post.image}" alt="${post.title}" class="post-image" style="width: 100%; border-radius: 8px;">
                </div>
            ` : ''}

            <div class="content">
                <p>${post.description}</p>
                
                ${post.petDetails ? `
                    <div class="box mt-3">
                        <strong>Pet Details:</strong><br>
                        <strong>Name:</strong> ${post.petDetails.name}<br>
                        <strong>Type:</strong> ${capitalizeFirst(post.petDetails.type)}<br>
                        <strong>Breed:</strong> ${post.petDetails.breed}<br>
                        <strong>Age:</strong> ${post.petDetails.age}
                    </div>
                ` : ''}
            </div>

            <div class="level">
                <div class="level-left">
                    <div class="level-item">
                        <button class="button is-small is-outlined" onclick="toggleLike(${post.id})">
                            <span class="icon">
                                <i class="fas fa-heart"></i>
                            </span>
                            <span>${post.likes}</span>
                        </button>
                    </div>
                    <div class="level-item">
                        <button class="button is-small is-outlined" onclick="showPostDetails(${post.id})">
                            <span class="icon">
                                <i class="fas fa-comments"></i>
                            </span>
                            <span>${post.comments.length}</span>
                        </button>
                    </div>
                    <div class="level-item">
                        <button class="button is-small is-outlined" onclick="sharePost(${post.id})">
                            <span class="icon">
                                <i class="fas fa-share"></i>
                            </span>
                            <span>${post.shares}</span>
                        </button>
                    </div>
                </div>
                <div class="level-right">
                    <div class="level-item">
                        <button class="button is-primary is-small" onclick="showPostDetails(${post.id})">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    return postDiv;
}

function showCreatePostModal(postType = '') {
    const modal = document.getElementById('createPostModal');
    modal.classList.add('is-active');
    
    // Reset form
    document.getElementById('createPostForm').reset();
    document.getElementById('imagePreview').style.display = 'none';
    document.getElementById('fileName').textContent = 'No file selected';
    
    // Set post type if provided
    if (postType) {
        document.getElementById('postType').value = postType;
        togglePostSections(postType);
    }
}

function setupPostTypeChange() {
    const postTypeSelect = document.getElementById('postType');
    if (postTypeSelect) {
        postTypeSelect.addEventListener('change', function() {
            togglePostSections(this.value);
        });
    }
}

function togglePostSections(postType) {
    const petDetailsSection = document.getElementById('petDetailsSection');
    const locationSection = document.getElementById('locationSection');
    const contactSection = document.getElementById('contactSection');
    
    if (postType === 'lost' || postType === 'found' || postType === 'adoption') {
        petDetailsSection.style.display = 'block';
        locationSection.style.display = 'block';
        contactSection.style.display = 'block';
    } else {
        petDetailsSection.style.display = 'none';
        locationSection.style.display = 'none';
        contactSection.style.display = 'none';
    }
}

function handleImageUpload(event) {
    const file = event.target.files[0];
    const fileName = document.getElementById('fileName');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    
    if (file) {
        fileName.textContent = file.name;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        fileName.textContent = 'No file selected';
        imagePreview.style.display = 'none';
    }
}

function createPost() {
    const form = document.getElementById('createPostForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    const postType = document.getElementById('postType').value;
    const title = document.getElementById('postTitle').value;
    const description = document.getElementById('postDescription').value;
    const imageFile = document.getElementById('postImage').files[0];
    
    let petDetails = null;
    let location = null;
    let contactInfo = null;
    
    if (postType === 'lost' || postType === 'found' || postType === 'adoption') {
        const petName = document.getElementById('petName').value;
        const petTypeValue = document.getElementById('petType').value;
        const petBreed = document.getElementById('petBreed').value;
        const petAge = document.getElementById('petAge').value;
        
        if (petName || petTypeValue || petBreed || petAge) {
            petDetails = {
                name: petName || 'Unknown',
                type: petTypeValue || 'unknown',
                breed: petBreed || 'Unknown',
                age: petAge || 'Unknown'
            };
        }
        
        location = document.getElementById('postLocation').value;
        contactInfo = document.getElementById('contactInfo').value;
    }
    
    const newPost = {
        id: posts.length + 1,
        type: postType,
        title: title,
        description: description,
        author: currentUser.name,
        authorId: currentUser.id,
        timestamp: new Date(),
        image: imageFile ? URL.createObjectURL(imageFile) : null,
        petDetails: petDetails,
        location: location,
        contactInfo: contactInfo,
        comments: [],
        likes: 0,
        shares: 0
    };
    
    posts.unshift(newPost);
    filteredPosts = [...posts];
    displayPosts();
    updateCommunityStats();
    closeModal('createPostModal');
    showNotification('Post created successfully!', 'success');
}

function showPostDetails(postId) {
    const post = posts.find(p => p.id === postId);
    if (!post) return;
    
    currentPost = post;
    
    const modal = document.getElementById('postDetailsModal');
    const modalTitle = document.getElementById('modalPostTitle');
    const modalContent = document.getElementById('modalPostContent');
    
    modalTitle.textContent = post.title;
    
    const typeClass = getPostTypeClass(post.type);
    const typeIcon = getPostTypeIcon(post.type);
    const timeAgo = formatTimeAgo(post.timestamp);
    
    modalContent.innerHTML = `
        <div class="media">
            <div class="media-left">
                <span class="icon is-large ${typeClass}">
                    <i class="${typeIcon} fa-2x"></i>
                </span>
            </div>
            <div class="media-content">
                <p class="title is-4">${post.title}</p>
                <p class="subtitle is-6">
                    by <strong>${post.author}</strong>
                    <span class="tag ${getPostTypeTagClass(post.type)} ml-2">
                        ${capitalizeFirst(post.type)}
                    </span>
                </p>
                <p class="post-meta">
                    <span class="icon">
                        <i class="fas fa-clock"></i>
                    </span>
                    ${timeAgo}
                    ${post.location ? `<span class="ml-3"><span class="icon"><i class="fas fa-map-marker-alt"></i></span> ${post.location}</span>` : ''}
                </p>
            </div>
        </div>

        ${post.image ? `
            <div class="content">
                <img src="${post.image}" alt="${post.title}" style="width: 100%; border-radius: 8px;">
            </div>
        ` : ''}

        <div class="content">
            <p>${post.description}</p>
            
            ${post.petDetails ? `
                <div class="box mt-3">
                    <strong>Pet Details:</strong><br>
                    <strong>Name:</strong> ${post.petDetails.name}<br>
                    <strong>Type:</strong> ${capitalizeFirst(post.petDetails.type)}<br>
                    <strong>Breed:</strong> ${post.petDetails.breed}<br>
                    <strong>Age:</strong> ${post.petDetails.age}
                </div>
            ` : ''}
            
            ${post.contactInfo ? `
                <div class="notification is-info is-light mt-3">
                    <strong>Contact Information:</strong> ${post.contactInfo}
                </div>
            ` : ''}
        </div>

        <div class="level">
            <div class="level-left">
                <div class="level-item">
                    <button class="button is-small is-outlined" onclick="toggleLike(${post.id})">
                        <span class="icon">
                            <i class="fas fa-heart"></i>
                        </span>
                        <span>${post.likes}</span>
                    </button>
                </div>
                <div class="level-item">
                    <button class="button is-small is-outlined" onclick="sharePost(${post.id})">
                        <span class="icon">
                            <i class="fas fa-share"></i>
                        </span>
                        <span>${post.shares}</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    displayComments();
    modal.classList.add('is-active');
}

function displayComments() {
    if (!currentPost) return;
    
    const container = document.getElementById('commentsContainer');
    container.innerHTML = '';
    
    if (currentPost.comments.length === 0) {
        container.innerHTML = '<p class="has-text-grey">No comments yet. Be the first to comment!</p>';
        return;
    }
    
    currentPost.comments.forEach(comment => {
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment';
        commentDiv.innerHTML = `
            <div class="content">
                <strong>${comment.author}</strong>
                <small class="has-text-grey ml-2">${formatTimeAgo(comment.timestamp)}</small>
                <p>${comment.text}</p>
            </div>
        `;
        container.appendChild(commentDiv);
    });
}

function addComment() {
    if (!currentPost) return;
    
    const input = document.getElementById('commentInput');
    const commentText = input.value.trim();
    
    if (!commentText) return;
    
    const newComment = {
        id: currentPost.comments.length + 1,
        author: currentUser.name,
        text: commentText,
        timestamp: new Date()
    };
    
    currentPost.comments.push(newComment);
    input.value = '';
    displayComments();
    displayPosts(); // Refresh main posts to update comment count
    showNotification('Comment added!', 'success');
}

function contactPoster() {
    if (!currentPost) return;
    
    showChatModal(currentPost.authorId, currentPost.author);
}

function showChatModal(userId, userName) {
    currentChatUser = { id: userId, name: userName };
    
    const modal = document.getElementById('chatModal');
    const chatTitle = document.getElementById('chatTitle');
    
    chatTitle.textContent = `Chat with ${userName}`;
    
    displayChatMessages(userId);
    modal.classList.add('is-active');
}

function displayChatMessages(userId) {
    const container = document.getElementById('chatContainer');
    container.innerHTML = '';
    
    const messages = chatMessages[userId] || [];
    
    if (messages.length === 0) {
        container.innerHTML = '<p class="has-text-grey has-text-centered">No messages yet. Start a conversation!</p>';
        return;
    }
    
    messages.forEach(message => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-bubble ${message.isOwn ? 'own' : 'other'} notification`;
        messageDiv.innerHTML = `
            <div class="content">
                <strong>${message.senderName}</strong>
                <small class="has-text-grey ml-2">${formatTimeAgo(message.timestamp)}</small>
                <p>${message.message}</p>
            </div>
        `;
        container.appendChild(messageDiv);
    });
    
    container.scrollTop = container.scrollHeight;
}

function sendMessage() {
    if (!currentChatUser) return;
    
    const input = document.getElementById('messageInput');
    const messageText = input.value.trim();
    
    if (!messageText) return;
    
    if (!chatMessages[currentChatUser.id]) {
        chatMessages[currentChatUser.id] = [];
    }
    
    const newMessage = {
        id: chatMessages[currentChatUser.id].length + 1,
        senderId: currentUser.id,
        senderName: currentUser.name,
        message: messageText,
        timestamp: new Date(),
        isOwn: true
    };
    
    chatMessages[currentChatUser.id].push(newMessage);
    input.value = '';
    displayChatMessages(currentChatUser.id);
    
    // Simulate response after 2 seconds
    setTimeout(() => {
        const response = {
            id: chatMessages[currentChatUser.id].length + 1,
            senderId: currentChatUser.id,
            senderName: currentChatUser.name,
            message: getRandomResponse(),
            timestamp: new Date(),
            isOwn: false
        };
        chatMessages[currentChatUser.id].push(response);
        displayChatMessages(currentChatUser.id);
    }, 2000);
}

function handleMessageKeypress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function filterPosts() {
    const filterValue = document.getElementById('postFilter').value;
    
    if (filterValue === 'all') {
        filteredPosts = [...posts];
    } else {
        filteredPosts = posts.filter(post => post.type === filterValue);
    }
    
    displayedPosts = 4;
    displayPosts();
}

function searchPosts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchTerm) {
        filteredPosts = [...posts];
    } else {
        filteredPosts = posts.filter(post => 
            post.title.toLowerCase().includes(searchTerm) ||
            post.description.toLowerCase().includes(searchTerm) ||
            post.author.toLowerCase().includes(searchTerm) ||
            (post.petDetails && post.petDetails.name.toLowerCase().includes(searchTerm))
        );
    }
    
    displayedPosts = 4;
    displayPosts();
}

function loadMorePosts() {
    displayedPosts += 4;
    displayPosts();
}

function toggleLike(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likes += 1;
        displayPosts();
        if (currentPost && currentPost.id === postId) {
            showPostDetails(postId);
        }
        showNotification('Post liked!', 'success');
    }
}

function sharePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.shares += 1;
        displayPosts();
        if (currentPost && currentPost.id === postId) {
            showPostDetails(postId);
        }
        showNotification('Post shared!', 'success');
    }
}

function updateCommunityStats() {
    const totalPosts = posts.length;
    const lostPets = posts.filter(p => p.type === 'lost').length;
    const foundPets = posts.filter(p => p.type === 'found').length;
    const adoptionPosts = posts.filter(p => p.type === 'adoption').length;
    
    document.getElementById('totalPosts').textContent = totalPosts;
    document.getElementById('lostPets').textContent = lostPets;
    document.getElementById('foundPets').textContent = foundPets;
    document.getElementById('adoptionPosts').textContent = adoptionPosts;
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('is-active');
    
    if (modalId === 'createPostModal') {
        document.getElementById('createPostForm').reset();
        document.getElementById('imagePreview').style.display = 'none';
        document.getElementById('fileName').textContent = 'No file selected';
    }
}

// Utility functions
function getPostTypeClass(type) {
    const classes = {
        'lost': 'has-text-danger',
        'found': 'has-text-success',
        'adoption': 'has-text-warning',
        'general': 'has-text-info'
    };
    return classes[type] || 'has-text-grey';
}

function getPostTypeIcon(type) {
    const icons = {
        'lost': 'fas fa-exclamation-triangle',
        'found': 'fas fa-search',
        'adoption': 'fas fa-heart',
        'general': 'fas fa-comments'
    };
    return icons[type] || 'fas fa-paw';
}

function getPostTypeTagClass(type) {
    const classes = {
        'lost': 'is-danger',
        'found': 'is-success',
        'adoption': 'is-warning',
        'general': 'is-info'
    };
    return classes[type] || 'is-light';
}

function capitalizeFirst(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const diff = now - new Date(timestamp);
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
    return 'Just now';
}

function getRandomResponse() {
    const responses = [
        "Thanks for reaching out! I'll get back to you soon.",
        "Hi! I saw your message. Let me know how I can help.",
        "Hello! Thanks for your interest in my post.",
        "Hi there! I appreciate you contacting me.",
        "Thanks for the message! I'll respond as soon as possible."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
}

// Notification function
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification is-${type}`;
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.zIndex = '1000';
    notification.innerHTML = `
        <button class="delete" onclick="this.parentElement.remove()"></button>
        ${message}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 3000);
}
