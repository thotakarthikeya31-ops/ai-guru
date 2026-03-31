// Chat Interface JavaScript for AI Guru

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const messageInput = document.getElementById('messageInput');
    const sendButton = document.getElementById('sendButton');
    const messagesContainer = document.getElementById('messagesContainer');
    const typingIndicator = document.getElementById('typingIndicator');
    const charCount = document.getElementById('charCount');
    const chatHistory = document.getElementById('chatHistory');
    const userName = document.getElementById('userName');
    const userEmail = document.getElementById('userEmail');
    const settingsModal = document.getElementById('settingsModal');
    const voiceModal = document.getElementById('voiceModal');

    // State variables
    let currentChatId = null;
    let chatHistoryData = [];
    let isTyping = false;
    let isRecording = false;
    let settings = {
        aiPersonality: 'helpful',
        responseLength: 'medium',
        language: 'en',
        darkMode: false
    };

    // Initialize
    initializeApp();

    function initializeApp() {
        // Load user data
        loadUserData();

        // Load settings
        loadSettings();

        // Load chat history
        loadChatHistory();

        // Set up event listeners
        setupEventListeners();

        // Auto-resize textarea
        setupTextareaAutoResize();

        // Check for existing chat
        const urlParams = new URLSearchParams(window.location.search);
        const chatId = urlParams.get('chat');
        if (chatId) {
            loadChat(chatId);
        } else {
            startNewChat();
        }
    }

    function loadUserData() {
        const name = localStorage.getItem('userName') || 'User';
        const email = localStorage.getItem('userEmail') || 'user@example.com';

        userName.textContent = name;
        userEmail.textContent = email;
    }

    function loadSettings() {
        const savedSettings = localStorage.getItem('aiGuruSettings');
        if (savedSettings) {
            settings = { ...settings, ...JSON.parse(savedSettings) };
        }

        // Apply settings
        applySettings();
    }

    function applySettings() {
        // Apply dark mode
        if (settings.darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }

        // Update form values
        document.getElementById('aiPersonality').value = settings.aiPersonality;
        document.getElementById('responseLength').value = settings.responseLength;
        document.getElementById('language').value = settings.language;
        document.getElementById('darkMode').checked = settings.darkMode;
    }

    function saveSettings() {
        localStorage.setItem('aiGuruSettings', JSON.stringify(settings));
    }

    function setupEventListeners() {
        // Message input
        messageInput.addEventListener('input', updateCharCount);
        messageInput.addEventListener('keydown', handleKeyDown);

        // Send button
        sendButton.addEventListener('click', sendMessage);

        // Settings
        document.getElementById('aiPersonality').addEventListener('change', updateSetting);
        document.getElementById('responseLength').addEventListener('change', updateSetting);
        document.getElementById('language').addEventListener('change', updateSetting);
        document.getElementById('darkMode').addEventListener('change', updateSetting);
    }

    function updateSetting(e) {
        const { id, value, checked } = e.target;
        settings[id] = id === 'darkMode' ? checked : value;
        saveSettings();
        applySettings();
    }

    function setupTextareaAutoResize() {
        messageInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
    }

    function updateCharCount() {
        const count = messageInput.value.length;
        charCount.textContent = `${count}/2000`;
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    }

    function sendMessage() {
        const message = messageInput.value.trim();
        if (!message || isTyping) return;

        // Add user message
        addMessage(message, 'user');

        // Clear input
        messageInput.value = '';
        updateCharCount();
        messageInput.style.height = 'auto';

        // Show typing indicator
        showTypingIndicator();

        // Generate AI response
        setTimeout(() => {
            generateAIResponse(message);
        }, 1000 + Math.random() * 2000); // Random delay for realism
    }

    function sendSuggestedPrompt(prompt) {
        messageInput.value = prompt;
        updateCharCount();
        messageInput.focus();
        sendMessage();
    }

    function addMessage(text, sender, timestamp = new Date()) {
        const messageWrapper = document.createElement('div');
        messageWrapper.className = `message-wrapper ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.innerHTML = sender === 'user' ? '<i class="fas fa-user"></i>' : '<i class="fas fa-robot"></i>';

        const content = document.createElement('div');
        content.className = 'message-content';

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';

        const messageText = document.createElement('div');
        messageText.className = 'message-text';
        messageText.textContent = text;

        const time = document.createElement('div');
        time.className = 'message-time';
        time.textContent = formatTime(timestamp);

        bubble.appendChild(messageText);
        bubble.appendChild(time);
        content.appendChild(bubble);

        messageWrapper.appendChild(avatar);
        messageWrapper.appendChild(content);

        // Remove suggested prompts if this is the first user message
        if (sender === 'user' && document.querySelector('.suggested-prompts')) {
            document.querySelector('.suggested-prompts').remove();
        }

        messagesContainer.appendChild(messageWrapper);
        scrollToBottom();

        // Save to chat history
        saveMessageToHistory(text, sender, timestamp);
    }

    function generateAIResponse(userMessage) {
        hideTypingIndicator();

        // Simple AI response logic (in a real app, this would call an API)
        const responses = {
            greeting: [
                "Hello! How can I help you today?",
                "Hi there! I'm here to assist you with anything you need.",
                "Greetings! What would you like to know?"
            ],
            coding: [
                "I'd be happy to help you with coding! Could you provide more details about what you're working on?",
                "Programming is one of my specialties. What language are you using and what specific problem are you facing?",
                "I can help you with code! Whether it's debugging, writing new functions, or explaining concepts, just let me know."
            ],
            general: [
                "That's an interesting question. Let me think about that...",
                "I'd be glad to help you with that. Here's what I know:",
                "Great question! Let me provide you with a comprehensive answer."
            ]
        };

        let response = "I understand you're asking about: " + userMessage + ". This is a placeholder response. In a real implementation, this would connect to an AI API like OpenAI's GPT.";

        // Simple keyword matching for demo
        const lowerMessage = userMessage.toLowerCase();
        if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
            response = responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
        } else if (lowerMessage.includes('code') || lowerMessage.includes('python') || lowerMessage.includes('javascript') || lowerMessage.includes('programming')) {
            response = responses.coding[Math.floor(Math.random() * responses.coding.length)];
        } else {
            response = responses.general[Math.floor(Math.random() * responses.general.length)] + "\n\n" + response;
        }

        // Add personality based on settings
        if (settings.aiPersonality === 'creative') {
            response += "\n\n💡 As a creative AI, I love exploring innovative solutions!";
        } else if (settings.aiPersonality === 'analytical') {
            response += "\n\n📊 Analyzing this step by step for maximum clarity.";
        }

        // Adjust length based on settings
        if (settings.responseLength === 'short') {
            response = response.split('.')[0] + '.';
        }

        addMessage(response, 'ai');
    }

    function showTypingIndicator() {
        isTyping = true;
        typingIndicator.style.display = 'flex';
        scrollToBottom();
    }

    function hideTypingIndicator() {
        isTyping = false;
        typingIndicator.style.display = 'none';
    }

    function scrollToBottom() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function startNewChat() {
        currentChatId = Date.now().toString();
        clearMessages();
        addWelcomeMessage();

        // Add to chat history
        const chatItem = {
            id: currentChatId,
            title: 'New Chat',
            timestamp: new Date(),
            messages: []
        };

        chatHistoryData.unshift(chatItem);
        updateChatHistoryUI();
        saveChatHistory();
    }

    function clearMessages() {
        // Keep only the welcome message and suggested prompts
        const welcomeElements = messagesContainer.querySelectorAll(':not(.message-wrapper):not(.suggested-prompts)');
        welcomeElements.forEach(el => el.remove());

        const messages = messagesContainer.querySelectorAll('.message-wrapper');
        messages.forEach(msg => msg.remove());
    }

    function addWelcomeMessage() {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'message-wrapper ai-message';
        welcomeMessage.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">
                    <div class="message-text">Hello! I'm AI Guru, your intelligent assistant. I'm here to help you with any questions, provide information, assist with coding, writing, analysis, and much more. How can I assist you today?</div>
                    <div class="message-time">Just now</div>
                </div>
            </div>
        `;

        const suggestedPrompts = document.createElement('div');
        suggestedPrompts.className = 'suggested-prompts';
        suggestedPrompts.innerHTML = `
            <div class="prompts-title">Suggested prompts:</div>
            <div class="prompts-grid">
                <div class="prompt-card" onclick="sendSuggestedPrompt('Explain quantum computing in simple terms')">
                    <i class="fas fa-atom"></i>
                    <span>Explain quantum computing</span>
                </div>
                <div class="prompt-card" onclick="sendSuggestedPrompt('Write a Python function to calculate fibonacci numbers')">
                    <i class="fas fa-code"></i>
                    <span>Python Fibonacci function</span>
                </div>
                <div class="prompt-card" onclick="sendSuggestedPrompt('What are the benefits of renewable energy?')">
                    <i class="fas fa-solar-panel"></i>
                    <span>Renewable energy benefits</span>
                </div>
                <div class="prompt-card" onclick="sendSuggestedPrompt('Create a study plan for learning machine learning')">
                    <i class="fas fa-brain"></i>
                    <span>ML study plan</span>
                </div>
            </div>
        `;

        messagesContainer.appendChild(welcomeMessage);
        messagesContainer.appendChild(suggestedPrompts);
    }

    function saveMessageToHistory(text, sender, timestamp) {
        if (!currentChatId) return;

        const chat = chatHistoryData.find(c => c.id === currentChatId);
        if (chat) {
            chat.messages.push({ text, sender, timestamp });
            chat.timestamp = new Date();

            // Update chat title if it's the first user message
            if (sender === 'user' && chat.title === 'New Chat') {
                chat.title = text.length > 30 ? text.substring(0, 30) + '...' : text;
            }

            updateChatHistoryUI();
            saveChatHistory();
        }
    }

    function loadChatHistory() {
        const saved = localStorage.getItem('aiGuruChatHistory');
        if (saved) {
            chatHistoryData = JSON.parse(saved);
            updateChatHistoryUI();
        }
    }

    function saveChatHistory() {
        localStorage.setItem('aiGuruChatHistory', JSON.stringify(chatHistoryData));
    }

    function updateChatHistoryUI() {
        chatHistory.innerHTML = '';

        chatHistoryData.forEach(chat => {
            const item = document.createElement('div');
            item.className = `history-item ${chat.id === currentChatId ? 'active' : ''}`;
            item.onclick = () => loadChat(chat.id);

            item.innerHTML = `
                <div class="history-item-title">${chat.title}</div>
                <div class="history-item-time">${formatChatTime(chat.timestamp)}</div>
            `;

            chatHistory.appendChild(item);
        });
    }

    function formatChatTime(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) return 'Just now';
        if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
        if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
        return date.toLocaleDateString();
    }

    function loadChat(chatId) {
        const chat = chatHistoryData.find(c => c.id === chatId);
        if (!chat) return;

        currentChatId = chatId;
        clearMessages();

        // Load messages
        chat.messages.forEach(msg => {
            addMessage(msg.text, msg.sender, new Date(msg.timestamp));
        });

        // Update UI
        updateChatHistoryUI();
    }

    // Global functions for HTML onclick handlers
    window.sendSuggestedPrompt = sendSuggestedPrompt;
    window.startNewChat = startNewChat;
    window.showSettings = showSettings;
    window.closeSettings = closeSettings;
    window.logout = logout;
    window.toggleSidebar = toggleSidebar;
    window.toggleVoiceInput = toggleVoiceInput;
    window.closeVoiceInput = closeVoiceInput;
    window.toggleRecording = toggleRecording;
    window.attachFile = attachFile;

    function showSettings() {
        settingsModal.classList.add('show');
    }

    function closeSettings() {
        settingsModal.classList.remove('show');
    }

    function logout() {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('userLoggedIn');
            localStorage.removeItem('userEmail');
            localStorage.removeItem('userName');
            window.location.href = '../login/';
        }
    }

    function toggleSidebar() {
        const sidebar = document.querySelector('.sidebar');
        const mainChat = document.querySelector('.main-chat');

        sidebar.classList.toggle('show');
        mainChat.classList.toggle('expanded');
    }

    function toggleVoiceInput() {
        voiceModal.classList.add('show');
    }

    function closeVoiceInput() {
        voiceModal.classList.remove('show');
        if (isRecording) {
            toggleRecording();
        }
    }

    function toggleRecording() {
        const voiceBtn = document.getElementById('voiceButton');
        const voiceStatus = document.getElementById('voiceStatus');

        isRecording = !isRecording;

        if (isRecording) {
            voiceBtn.classList.add('recording');
            voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
            voiceStatus.textContent = 'Listening... Speak now';
        } else {
            voiceBtn.classList.remove('recording');
            voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            voiceStatus.textContent = 'Click to start recording';
        }
    }

    function attachFile() {
        // In a real app, this would open a file picker
        alert('File attachment feature would be implemented here');
    }

    // Handle window resize for mobile
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            const sidebar = document.querySelector('.sidebar');
            const mainChat = document.querySelector('.main-chat');

            sidebar.classList.remove('show');
            mainChat.classList.remove('expanded');
        }
    });

    // Close modals when clicking outside
    settingsModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeSettings();
        }
    });

    voiceModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeVoiceInput();
        }
    });

    // Initialize with welcome message
    addWelcomeMessage();
});