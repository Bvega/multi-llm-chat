/**
 * ============================================
 * MULTI-LLM CHAT - APP.JS (CORS PROXY VERSION)
 * ============================================
 * 
 * This file contains all the JavaScript logic for our multi-LLM chat application.
 * 
 * MAIN CONCEPTS COVERED:
 * - DOM Manipulation (creating and updating HTML elements)
 * - Event Handling (responding to user actions)
 * - API Integration (calling external services)
 * - Async/Await (handling asynchronous operations)
 * - Local Storage (saving data in the browser)
 * - Streaming Responses (real-time text display)
 * 
 * CODE ORGANIZATION:
 * 1. Configuration & State
 * 2. Utility Functions
 * 3. API Functions (one for each AI model)
 * 4. UI Functions
 * 5. Event Listeners
 * 6. Initialization
 */

// ============================================
// 1. CONFIGURATION & STATE MANAGEMENT
// ============================================

/**
 * Application State
 * This object holds all the dynamic data for our application
 * Think of it as the "memory" of our app
 */
const state = {
  // API keys (loaded from localStorage)
  apiKeys: {
    openai: '',
    anthropic: '',
    google: ''
  },
  
  // Which models are currently enabled
  activeModels: {
    chatgpt: true,
    claude: true,
    gemini: true
  },
  
  // Conversation history for each model
  // This allows models to have context of previous messages
  conversations: {
    chatgpt: [],
    claude: [],
    gemini: []
  },
  
  // Track if models are currently processing
  isProcessing: {
    chatgpt: false,
    claude: false,
    gemini: false
  }
};

/**
 * API Configuration
 * Endpoints and model identifiers for each service
 * NOTE: Using CORS proxy for Claude only
 */
const API_CONFIG = {
  openai: {
    url: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-4o-mini',
    name: 'ChatGPT'
  },
  anthropic: {
    url: 'https://corsproxy.io/?https://api.anthropic.com/v1/messages',
    model: 'claude-sonnet-4-5-20250929',
    name: 'Claude'
  },
  google: {
    url: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
    model: 'gemini-1.5-flash',
    name: 'Gemini'
  }
};

// ============================================
// 2. UTILITY FUNCTIONS
// ============================================

/**
 * Load API keys from browser's localStorage
 * localStorage persists data even after the browser is closed
 */
function loadApiKeys() {
  // Try to get stored keys, return empty object if none exist
  const stored = localStorage.getItem('llm_api_keys');
  if (stored) {
    try {
      state.apiKeys = JSON.parse(stored);
      // Update the input fields with saved keys
      document.getElementById('openaiKey').value = state.apiKeys.openai || '';
      document.getElementById('anthropicKey').value = state.apiKeys.anthropic || '';
      document.getElementById('googleKey').value = state.apiKeys.google || '';
    } catch (error) {
      console.error('Error loading API keys:', error);
    }
  }
}

/**
 * Save API keys to localStorage
 */
function saveApiKeys() {
  // Get values from input fields
  state.apiKeys.openai = document.getElementById('openaiKey').value.trim();
  state.apiKeys.anthropic = document.getElementById('anthropicKey').value.trim();
  state.apiKeys.google = document.getElementById('googleKey').value.trim();
  
  // Save to localStorage as JSON string
  localStorage.setItem('llm_api_keys', JSON.stringify(state.apiKeys));
  
  console.log('API keys saved successfully!');
}

/**
 * Load conversations from localStorage
 */
function loadConversations() {
  const stored = localStorage.getItem('llm_conversations');
  if (stored) {
    try {
      state.conversations = JSON.parse(stored);
      // Restore messages to the UI
      restoreMessagesToUI();
    } catch (error) {
      console.error('Error loading conversations:', error);
    }
  }
}

/**
 * Save conversations to localStorage
 */
function saveConversations() {
  localStorage.setItem('llm_conversations', JSON.stringify(state.conversations));
  showNotification('Conversations saved!', 'success');
}

/**
 * Restore saved messages to the UI
 */
function restoreMessagesToUI() {
  // Loop through each model
  for (const model in state.conversations) {
    const messages = state.conversations[model];
    const container = document.getElementById(`${model}Messages`);
    
    // Clear existing messages
    container.innerHTML = '';
    
    // Add each message to the UI
    messages.forEach(msg => {
      addMessageToUI(model, msg.content, msg.role);
    });
  }
}

/**
 * Export conversations as JSON file
 */
function exportConversations() {
  // Create a Blob (file-like object) from our conversations
  const dataStr = JSON.stringify(state.conversations, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  
  // Create a download link
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `llm-conversations-${new Date().toISOString()}.json`;
  
  // Trigger download
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  // Clean up
  URL.revokeObjectURL(url);
  
  showNotification('Conversations exported!', 'success');
}

/**
 * Clear all conversations
 */
function clearAllConversations() {
  // Ask for confirmation
  if (confirm('Are you sure you want to clear all conversations? This cannot be undone.')) {
    // Reset conversations
    state.conversations = {
      chatgpt: [],
      claude: [],
      gemini: []
    };
    
    // Clear UI
    document.getElementById('chatgptMessages').innerHTML = '';
    document.getElementById('claudeMessages').innerHTML = '';
    document.getElementById('geminiMessages').innerHTML = '';
    
    // Save empty state
    localStorage.setItem('llm_conversations', JSON.stringify(state.conversations));
    
    showNotification('All conversations cleared!', 'success');
  }
}

/**
 * Show notification to user
 * @param {string} message - Message to display
 * @param {string} type - Type of notification (success, error, info)
 */
function showNotification(message, type = 'info') {
  // Create notification element
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 16px 24px;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    animation: slideIn 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => document.body.removeChild(notification), 300);
  }, 3000);
}

// ============================================
// 3. API FUNCTIONS
// ============================================

/**
 * Call OpenAI's ChatGPT API
 * @param {string} message - User's message
 * @param {string} containerId - DOM element ID to display response
 */
async function callChatGPT(message, containerId) {
  // Check if API key exists
  if (!state.apiKeys.openai) {
    addMessageToUI('chatgpt', 'Please add your OpenAI API key in settings.', 'error');
    return;
  }
  
  // Mark as processing
  state.isProcessing.chatgpt = true;
  updateStatusIndicator('chatgpt', true);
  
  // Add user message to conversation history
  state.conversations.chatgpt.push({ role: 'user', content: message });
  
  // Show loading indicator
  const loadingId = addLoadingIndicator(containerId);
  
  try {
    // Make API request
    const response = await fetch(API_CONFIG.openai.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${state.apiKeys.openai}`
      },
      body: JSON.stringify({
        model: API_CONFIG.openai.model,
        messages: state.conversations.chatgpt,
        stream: true,
        temperature: 0.7
      })
    });
    
    // Remove loading indicator
    removeLoadingIndicator(loadingId);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    // Handle streaming response
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let assistantMessage = '';
    let messageElement = null;
    
    // Read stream chunks
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      // Decode chunk
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.trim() !== '');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') continue;
          
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices[0]?.delta?.content;
            
            if (content) {
              assistantMessage += content;
              
              // Create or update message element
              if (!messageElement) {
                messageElement = addMessageToUI('chatgpt', '', 'assistant');
              }
              messageElement.textContent = assistantMessage;
              
              // Auto-scroll to bottom
              scrollToBottom(containerId);
            }
          } catch (e) {
            // Skip invalid JSON
            console.warn('Failed to parse chunk:', e);
          }
        }
      }
    }
    
    // Save assistant's response to conversation history
    state.conversations.chatgpt.push({ role: 'assistant', content: assistantMessage });
    
  } catch (error) {
    console.error('ChatGPT Error:', error);
    addMessageToUI('chatgpt', `Error: ${error.message}`, 'error');
  } finally {
    // Mark as not processing
    state.isProcessing.chatgpt = false;
    updateStatusIndicator('chatgpt', false);
  }
}

/**
 * Call Anthropic's Claude API
 * @param {string} message - User's message
 * @param {string} containerId - DOM element ID to display response
 */
async function callClaude(message, containerId) {
  if (!state.apiKeys.anthropic) {
    addMessageToUI('claude', 'Please add your Anthropic API key in settings.', 'error');
    return;
  }
  
  state.isProcessing.claude = true;
  updateStatusIndicator('claude', true);
  
  // Claude has a different message format
  const messages = state.conversations.claude.filter(m => m.role !== 'system');
  messages.push({ role: 'user', content: message });
  
  const loadingId = addLoadingIndicator(containerId);
  
  try {
    const response = await fetch(API_CONFIG.anthropic.url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': state.apiKeys.anthropic,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: API_CONFIG.anthropic.model,
        messages: messages,
        max_tokens: 4096,
        stream: true
      })
    });
    
    removeLoadingIndicator(loadingId);
    
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }
    
    // Handle streaming response
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let assistantMessage = '';
    let messageElement = null;
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n').filter(line => line.trim() !== '');
      
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          
          try {
            const parsed = JSON.parse(data);
            
            // Claude streams content in delta events
            if (parsed.type === 'content_block_delta' && parsed.delta?.text) {
              assistantMessage += parsed.delta.text;
              
              if (!messageElement) {
                messageElement = addMessageToUI('claude', '', 'assistant');
              }
              messageElement.textContent = assistantMessage;
              scrollToBottom(containerId);
            }
          } catch (e) {
            console.warn('Failed to parse chunk:', e);
          }
        }
      }
    }
    
    // Save to conversation history
    state.conversations.claude.push({ role: 'user', content: message });
    state.conversations.claude.push({ role: 'assistant', content: assistantMessage });
    
  } catch (error) {
    console.error('Claude Error:', error);
    addMessageToUI('claude', `Error: ${error.message}`, 'error');
  } finally {
    state.isProcessing.claude = false;
    updateStatusIndicator('claude', false);
  }
}

/**
 * Call Google's Gemini API (Non-streaming version for better compatibility)
 * @param {string} message - User's message
 * @param {string} containerId - DOM element ID to display response
 */
async function callGemini(message, containerId) {
  if (!state.apiKeys.google) {
    addMessageToUI('gemini', 'Please add your Google API key in settings.', 'error');
    return;
  }
  
  state.isProcessing.gemini = true;
  updateStatusIndicator('gemini', true);
  
  const loadingId = addLoadingIndicator(containerId);
  
  try {
    const url = `${API_CONFIG.google.url}?key=${state.apiKeys.google}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: message
          }]
        }]
      })
    });
    
    removeLoadingIndicator(loadingId);
    
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    const assistantMessage = data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from Gemini';
    
    addMessageToUI('gemini', assistantMessage, 'assistant');
    
    state.conversations.gemini.push({ role: 'user', content: message });
    state.conversations.gemini.push({ role: 'assistant', content: assistantMessage });
    
  } catch (error) {
    console.error('Gemini Error:', error);
    addMessageToUI('gemini', `Error: ${error.message}`, 'error');
  } finally {
    state.isProcessing.gemini = false;
    updateStatusIndicator('gemini', false);
  }
}

// ============================================
// 4. UI FUNCTIONS
// ============================================

/**
 * Add a message to the UI
 * @param {string} model - Model name (chatgpt, claude, gemini)
 * @param {string} content - Message content
 * @param {string} role - Message role (user, assistant, error)
 * @returns {HTMLElement} - The created message element
 */
function addMessageToUI(model, content, role) {
  const container = document.getElementById(`${model}Messages`);
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${role}`;
  messageDiv.textContent = content;
  container.appendChild(messageDiv);
  scrollToBottom(`${model}Messages`);
  return messageDiv;
}

/**
 * Add loading indicator
 * @param {string} containerId - Container to add indicator to
 * @returns {string} - ID of the loading indicator
 */
function addLoadingIndicator(containerId) {
  const container = document.getElementById(containerId);
  const loadingDiv = document.createElement('div');
  const loadingId = `loading-${Date.now()}`;
  loadingDiv.id = loadingId;
  loadingDiv.className = 'loading';
  loadingDiv.innerHTML = `
    <div class="loading-dot"></div>
    <div class="loading-dot"></div>
    <div class="loading-dot"></div>
  `;
  container.appendChild(loadingDiv);
  scrollToBottom(containerId);
  return loadingId;
}

/**
 * Remove loading indicator
 * @param {string} loadingId - ID of loading indicator to remove
 */
function removeLoadingIndicator(loadingId) {
  const loadingElement = document.getElementById(loadingId);
  if (loadingElement) {
    loadingElement.remove();
  }
}

/**
 * Update status indicator
 * @param {string} model - Model name
 * @param {boolean} active - Whether model is active/processing
 */
function updateStatusIndicator(model, active) {
  const indicator = document.getElementById(`${model}Status`);
  if (active) {
    indicator.classList.remove('inactive');
  } else {
    indicator.classList.add('inactive');
  }
}

/**
 * Scroll container to bottom
 * @param {string} containerId - Container to scroll
 */
function scrollToBottom(containerId) {
  const container = document.getElementById(containerId);
  container.scrollTop = container.scrollHeight;
}

/**
 * Send message to all active models
 */
async function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  
  // Validate input
  if (!message) {
    showNotification('Please enter a message!', 'error');
    return;
  }
  
  // Check if at least one model is active
  const hasActiveModel = Object.values(state.activeModels).some(active => active);
  if (!hasActiveModel) {
    showNotification('Please enable at least one model!', 'error');
    return;
  }
  
  // Add user message to all active model panels
  if (state.activeModels.chatgpt) {
    addMessageToUI('chatgpt', message, 'user');
  }
  if (state.activeModels.claude) {
    addMessageToUI('claude', message, 'user');
  }
  if (state.activeModels.gemini) {
    addMessageToUI('gemini', message, 'user');
  }
  
  // Clear input
  input.value = '';
  
  // Call APIs in parallel
  const promises = [];
  
  if (state.activeModels.chatgpt) {
    promises.push(callChatGPT(message, 'chatgptMessages'));
  }
  if (state.activeModels.claude) {
    promises.push(callClaude(message, 'claudeMessages'));
  }
  if (state.activeModels.gemini) {
    promises.push(callGemini(message, 'geminiMessages'));
  }
  
  // Wait for all API calls to complete
  await Promise.all(promises);
  
  // Auto-save conversations after each message
  saveConversations();
}

// ============================================
// 5. EVENT LISTENERS
// ============================================

/**
 * Initialize all event listeners
 * This function is called when the page loads
 */
function initializeEventListeners() {
  
  // Settings button - open settings panel
  document.getElementById('openSettingsBtn').addEventListener('click', () => {
    document.getElementById('settingsPanel').classList.add('active');
  });
  
  // Close settings button - save keys and close panel
  document.getElementById('closeSettingsBtn').addEventListener('click', () => {
    saveApiKeys();
    document.getElementById('settingsPanel').classList.remove('active');
  });
  
  // Close settings when clicking outside the panel
  document.getElementById('settingsPanel').addEventListener('click', (e) => {
    if (e.target.id === 'settingsPanel') {
      saveApiKeys();
      document.getElementById('settingsPanel').classList.remove('active');
    }
  });
  
  // Send button
  document.getElementById('sendBtn').addEventListener('click', sendMessage);
  
  // Enter key in textarea - send message (Shift+Enter for new line)
  document.getElementById('messageInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  
  // Save button
  document.getElementById('saveBtn').addEventListener('click', saveConversations);
  
  // Export button
  document.getElementById('exportBtn').addEventListener('click', exportConversations);
  
  // Clear button
  document.getElementById('clearBtn').addEventListener('click', clearAllConversations);
  
  // Model toggle buttons
  const toggles = document.querySelectorAll('.toggle-item');
  toggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
      const model = this.dataset.model;
      const checkbox = this.querySelector('input[type="checkbox"]');
      
      // Toggle checkbox
      checkbox.checked = !checkbox.checked;
      
      // Update state
      state.activeModels[model] = checkbox.checked;
      
      // Update UI
      if (checkbox.checked) {
        this.classList.add('active');
      } else {
        this.classList.remove('active');
      }
    });
  });
}

// ============================================
// 6. INITIALIZATION
// ============================================

/**
 * Initialize the application
 * This runs when the page loads
 */
function initializeApp() {
  console.log('🚀 Multi-LLM Chat initializing...');
  
  // Load saved data
  loadApiKeys();
  loadConversations();
  
  // Set up event listeners
  initializeEventListeners();
  
  // Set initial status indicators
  updateStatusIndicator('chatgpt', false);
  updateStatusIndicator('claude', false);
  updateStatusIndicator('gemini', false);
  
  console.log('✅ Multi-LLM Chat ready!');
  
  // Show welcome message if no conversations exist
  const hasConversations = Object.values(state.conversations).some(conv => conv.length > 0);
  if (!hasConversations) {
    showNotification('Welcome! Add your API keys in settings to get started.', 'info');
  }
}

// Run initialization when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM is already loaded
  initializeApp();
}
