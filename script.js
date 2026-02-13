/**
 * LoveNote - JavaScript Logic
 * Handles message creation, storage, and retrieval
 */

// ===== API Base URL =====
const API_BASE_URL = 'http://localhost:3000/api';

// ===== Initialize Messages Storage =====
async function initializeStorage() {
    try {
        const response = await fetch(`${API_BASE_URL}/messages`);
        const data = await response.json();
        return data.messages || [];
    } catch (error) {
        console.error('Error initializing storage:', error);
        return [];
    }
}

// ===== Save Message =====
async function saveMessage(messageData) {
    try {
        const response = await fetch(`${API_BASE_URL}/messages`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(messageData)
        });
        
        if (response.ok) {
            return messageData.id;
        } else {
            throw new Error('Failed to save message');
        }
    } catch (error) {
        console.error('Error saving message:', error);
        throw error;
    }
}

// ===== Get Message by ID =====
async function getMessageById(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/messages/${id}`);
        if (response.ok) {
            return await response.json();
        }
        return null;
    } catch (error) {
        console.error('Error getting message:', error);
        return null;
    }
}

// ===== Get All Messages =====
async function getAllMessages() {
    try {
        const response = await fetch(`${API_BASE_URL}/messages`);
        const data = await response.json();
        return data.messages || [];
    } catch (error) {
        console.error('Error getting messages:', error);
        return [];
    }
}

// ===== Generate Unique ID =====
function generateUniqueId() {
    const timestamp = Date.now().toString(36);
    const randomStr = Math.random().toString(36).substring(2, 8);
    return `${timestamp}-${randomStr}`;
}

// ===== Format Date =====
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// ===== Get Occasion Display Name =====
function getOccasionDisplayName(occasion) {
    const occasionNames = {
        'valentine': "Valentine's Day",
        'newyear': 'New Year',
        'easter': 'Easter',
        'christmas': 'Christmas',
        'birthday': 'Birthday',
        'anniversary': 'Anniversary'
    };
    return occasionNames[occasion] || occasion;
}

// ===== Get Theme Class =====
function getThemeClass(theme) {
    const themeClasses = {
        'romantic': 'theme-valentine',
        'friendly': 'theme-valentine',
        'family': 'theme-easter',
        'elegant': 'theme-anniversary'
    };
    return themeClasses[theme] || 'theme-valentine';
}

// ===== Floating Hearts Animation =====
function createFloatingHearts(count = 10) {
    const container = document.getElementById('heartsContainer');
    if (!container) return;

    const hearts = ['💕', '💗', '💖', '💘', '💝', '❤️', '💟'];

    for (let i = 0; i < count; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        // Random position and animation
        heart.style.left = Math.random() * 100 + '%';
        heart.style.animationDuration = (Math.random() * 5 + 8) + 's';
        heart.style.animationDelay = (Math.random() * 5) + 's';
        heart.style.fontSize = (Math.random() * 15 + 15) + 'px';
        
        container.appendChild(heart);
    }
}

// ===== Show Alert =====
function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alertContainer');
    if (!alertContainer) return;

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.innerHTML = `
        <span>${type === 'success' ? '✅' : '❌'}</span>
        <span>${message}</span>
    `;

    alertContainer.innerHTML = '';
    alertContainer.appendChild(alertDiv);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

// ===== Validate Form =====
function validateForm() {
    const senderName = document.getElementById('senderName').value.trim();
    const recipientName = document.getElementById('recipientName').value.trim();
    const occasion = document.getElementById('occasion').value;
    const theme = document.getElementById('theme').value;
    const message = document.getElementById('message').value.trim();

    if (!senderName || !recipientName || !occasion || !theme || !message) {
        showAlert('Please fill in all required fields.', 'error');
        return false;
    }

    if (message.length < 10) {
        showAlert('Please write a longer message (at least 10 characters).', 'error');
        return false;
    }

    return true;
}

// ===== Get Form Data =====
function getFormData() {
    return {
        id: generateUniqueId(),
        sender: document.getElementById('senderName').value.trim(),
        recipient: document.getElementById('recipientName').value.trim(),
        occasion: document.getElementById('occasion').value,
        theme: document.getElementById('theme').value,
        message: document.getElementById('message').value.trim(),
        date: new Date().toISOString()
    };
}

// ===== Show Preview =====
function showPreview() {
    const formData = getFormData();
    const previewContent = document.getElementById('previewContent');
    const previewModal = document.getElementById('previewModal');

    if (!previewContent || !previewModal) return;

    previewContent.innerHTML = `
        <div class="message-card" style="max-width: 500px; margin: 0 auto;">
            <div class="message-header">
                <span class="message-occasion">${getOccasionDisplayName(formData.occasion)}</span>
                <h1 class="message-recipient">${formData.recipient}</h1>
            </div>
            <div class="message-body">
                <p class="message-text">${formData.message}</p>
                <p class="message-sender">From: <strong>${formData.sender}</strong></p>
                <p class="message-date">${formatDate(formData.date)}</p>
            </div>
        </div>
    `;

    previewModal.classList.remove('hidden');
}

// ===== Submit Form =====
async function submitForm() {
    if (!validateForm()) return;

    const formData = getFormData();
    
    try {
        await saveMessage(formData);
        
        // Show success message
        showAlert('Message created successfully! Redirecting...', 'success');
        
        // Redirect to preview page after a short delay
        setTimeout(() => {
            window.location.href = `preview.html?id=${formData.id}`;
        }, 1500);
        
    } catch (error) {
        showAlert('Error saving message. Please try again.', 'error');
        console.error('Error saving message:', error);
    }
}

// ===== Load Message (for preview.html) =====
async function loadMessage() {
    const urlParams = new URLSearchParams(window.location.search);
    const messageId = urlParams.get('id');

    if (!messageId) {
        showErrorState();
        return;
    }

    const message = await getMessageById(messageId);

    if (!message) {
        showErrorState();
        return;
    }

    displayMessage(message);
}

// ===== Show Error State =====
function showErrorState() {
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('errorState').classList.remove('hidden');
}

// ===== Display Message =====
function displayMessage(message) {
    // Hide loading, show message card
    document.getElementById('loadingState').classList.add('hidden');
    document.getElementById('messageCard').classList.remove('hidden');

    // Apply theme class
    const cardInner = document.getElementById('messageCardInner');
    cardInner.classList.add(getThemeClass(message.theme));

    // Populate message data
    document.getElementById('messageOccasion').textContent = getOccasionDisplayName(message.occasion);
    document.getElementById('messageRecipient').textContent = message.recipient;
    document.getElementById('messageText').textContent = message.message;
    document.getElementById('messageSender').textContent = message.sender;
    document.getElementById('messageDate').textContent = formatDate(message.date);

    // Store message data for sharing
    window.currentMessage = message;
}

// ===== Get Message Data (for sharing) =====
function getMessageData() {
    return window.currentMessage || null;
}

// ===== Copy to Clipboard =====
function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).catch(err => {
            console.error('Failed to copy:', err);
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

// ===== Fallback Copy to Clipboard =====
function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
    } catch (err) {
        console.error('Fallback copy failed:', err);
    }
    
    document.body.removeChild(textArea);
}

// ===== Show Toast =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.querySelector('span').textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

// ===== Initialize =====
initializeStorage();
