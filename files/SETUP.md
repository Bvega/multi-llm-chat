# Setup Guide 🚀

This guide will walk you through setting up the Multi-LLM Chat application step-by-step, even if you're a complete beginner.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Getting API Keys](#getting-api-keys)
3. [Installation](#installation)
4. [Configuration](#configuration)
5. [Running the App](#running-the-app)
6. [Troubleshooting](#troubleshooting)
7. [Next Steps](#next-steps)

## Prerequisites

### What You Need

Before starting, make sure you have:

- ✅ A computer (Windows, Mac, or Linux)
- ✅ A web browser (Chrome, Firefox, Safari, or Edge)
- ✅ Internet connection
- ✅ A text editor (we recommend [VS Code](https://code.visualstudio.com/))

### Optional (for version control)

- Git installed ([Download here](https://git-scm.com/downloads))
- GitHub account ([Sign up free](https://github.com/signup))

## Getting API Keys

You need API keys from three services. Don't worry - they all have free tiers!

### 1. OpenAI API Key (ChatGPT)

**Cost:** Free trial with $5 credit, then pay-as-you-go

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Click "Sign up" (or "Log in" if you have an account)
3. Once logged in, click your profile icon → "API keys"
4. Click "Create new secret key"
5. **IMPORTANT:** Copy the key immediately! You won't see it again
6. Save it somewhere safe (like a password manager)

**Key format:** Starts with `sk-proj-...` or `sk-...`

**Free Tier:** $5 credit for first 3 months (enough for testing)

### 2. Anthropic API Key (Claude)

**Cost:** Free $5 credit, then pay-as-you-go

1. Go to [Anthropic Console](https://console.anthropic.com/)
2. Sign up for an account
3. Go to "API Keys" in the sidebar
4. Click "Create Key"
5. Copy and save the key

**Key format:** Starts with `sk-ant-...`

**Free Tier:** $5 credit (enough for ~250,000 words)

### 3. Google API Key (Gemini)

**Cost:** Completely free tier available!

1. Go to [Google AI Studio](https://makersuite.google.com/)
2. Sign in with your Google account
3. Click "Get API Key"
4. Click "Create API key in new project"
5. Copy the key

**Key format:** Starts with `AIza...`

**Free Tier:** 60 requests per minute (very generous!)

## Installation

### Method 1: Download (Easiest for Beginners)

1. **Download the project**
   - If you have the ZIP file, extract it to a folder
   - Or download from GitHub: Click "Code" → "Download ZIP"

2. **Extract the files**
   - Right-click the ZIP file
   - Choose "Extract All..." (Windows) or double-click (Mac)
   - Choose a location you'll remember (like Desktop or Documents)

3. **Open the folder**
   - You should see these files:
     ```
     multi-llm-chat/
     ├── index.html
     ├── styles.css
     ├── app.js
     ├── README.md
     └── .gitignore
     ```

### Method 2: Using Git (For Version Control)

1. **Open Terminal/Command Prompt**
   - Windows: Press `Win + R`, type `cmd`, press Enter
   - Mac: Press `Cmd + Space`, type "Terminal", press Enter
   - Linux: Press `Ctrl + Alt + T`

2. **Navigate to where you want the project**
   ```bash
   cd Desktop  # Or wherever you want it
   ```

3. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd multi-llm-chat
   ```

4. **Open in VS Code (optional)**
   ```bash
   code .
   ```

## Configuration

### Adding Your API Keys

1. **Open the app**
   - Double-click `index.html`
   - It should open in your default browser
   - If not, right-click → "Open with" → Choose your browser

2. **Open Settings**
   - Click the "⚙️ Settings" button in the top-right corner

3. **Enter Your API Keys**
   - Paste your OpenAI key in the first box
   - Paste your Anthropic key in the second box
   - Paste your Google key in the third box

4. **Save**
   - Click "Save & Close"
   - Your keys are now stored in your browser

**Security Note:** Your API keys are stored in your browser's localStorage. They never leave your computer unless you make an API call.

## Running the App

### First Test

1. **Enable Models**
   - Make sure all three toggles (ChatGPT, Claude, Gemini) are lit up
   - If not, click them to enable

2. **Send a Test Message**
   - Type a simple question in the input box at the bottom
   - Example: "What is 2 + 2?"
   - Press "📤 Send" or hit Enter

3. **Watch the Magic!**
   - You should see responses appear in all three panels
   - They stream in real-time (word by word)
   - Each AI has its own style!

### Understanding the Interface

```
┌─────────────────────────────────────┐
│  🤖 Multi-LLM Chat     [⚙️ Settings]│ ← Header
├─────────────────────────────────────┤
│ [✓ ChatGPT] [✓ Claude] [✓ Gemini]  │ ← Model Toggles
├─────────────────────────────────────┤
│  ┌──────┐  ┌──────┐  ┌──────┐      │
│  │ChatGPT│  │Claude│  │Gemini│      │ ← Chat Panels
│  │      │  │      │  │      │      │   (Responses appear here)
│  │      │  │      │  │      │      │
│  └──────┘  └──────┘  └──────┘      │
├─────────────────────────────────────┤
│ [Type your message...]              │ ← Input Area
│ [📤Send] [💾Save] [📥Export] [🗑️Clear]│
└─────────────────────────────────────┘
```

## Troubleshooting

### Common Issues

#### 1. "Please add your API key in settings"

**Problem:** You haven't added an API key for that model

**Solution:**
- Click ⚙️ Settings
- Make sure you've pasted the correct key
- Check there are no extra spaces
- Click "Save & Close"

#### 2. API Error: 401 Unauthorized

**Problem:** Your API key is invalid or expired

**Solution:**
- Double-check you copied the full key
- Make sure the key hasn't been deleted from the provider's dashboard
- Generate a new key if needed

#### 3. API Error: 429 Too Many Requests

**Problem:** You've hit the rate limit

**Solution:**
- Wait a few minutes
- Reduce how many models you're using at once
- Upgrade your API plan if needed

#### 4. Nothing Happens When I Click Send

**Problem:** JavaScript might not be running

**Solution:**
- Check browser console (Press F12)
- Look for red error messages
- Make sure you opened `index.html` (not just viewing the code)
- Try a different browser

#### 5. Panel Looks Weird/Broken

**Problem:** CSS might not be loading

**Solution:**
- Make sure `styles.css` is in the same folder as `index.html`
- Try refreshing the page (Ctrl+R or Cmd+R)
- Clear browser cache

#### 6. CORS Error

**Problem:** Some browsers block API calls from local files

**Solution:**
- Use a local server instead of opening the file directly
- Install [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) for VS Code
- Or use Python: `python -m http.server 8000`

### Getting More Help

1. **Check the browser console**
   - Press F12 to open DevTools
   - Look in the "Console" tab for errors
   - Copy the error message when asking for help

2. **Look at the Network tab**
   - Still in DevTools, click "Network"
   - Click "Send" again
   - Look for failed requests (shown in red)
   - Click on them to see details

3. **Ask for help**
   - Open an issue on GitHub
   - Include:
     - What you were trying to do
     - What happened instead
     - Any error messages
     - Your browser and OS version

## Next Steps

### Learning More

Now that you have it running, here's what to explore:

1. **Read the Code Comments**
   - Open `app.js` in VS Code
   - Read through the comments - they explain everything!

2. **Try Modifying Things**
   - Change colors in `styles.css`
   - Add your own CSS animations
   - Modify the welcome message

3. **Experiment with Features**
   - Toggle models on and off
   - Save conversations
   - Export and look at the JSON format
   - Try different types of questions

### Advanced Setup

Want to take it further?

#### Set Up Git Version Control

```bash
# Initialize Git (if not already done)
git init

# Create your first commit
git add .
git commit -m "Initial setup of Multi-LLM Chat"

# Create a GitHub repository and push
# (Follow GitHub's instructions)
```

#### Set Up a Local Server

Using Python:
```bash
python -m http.server 8000
# Open http://localhost:8000 in browser
```

Using Node.js:
```bash
npx http-server -p 8000
# Open http://localhost:8000 in browser
```

Using VS Code:
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

#### Create a Backend (Advanced)

For better security, create a backend server to handle API keys:

1. Learn Node.js basics
2. Set up Express.js server
3. Move API keys to environment variables
4. Create proxy endpoints
5. Deploy to a hosting service

## Tips for Beginners

### Do's ✅

- **Start small** - Get one thing working before adding more
- **Read error messages** - They usually tell you what's wrong
- **Use console.log()** - Add `console.log("Hello")` to see what's happening
- **Save often** - Press Ctrl+S frequently
- **Test in browser** - Refresh after each change
- **Ask questions** - There are no stupid questions!

### Don'ts ❌

- **Don't share your API keys** - They're like passwords
- **Don't commit keys to Git** - Use `.gitignore`
- **Don't give up** - Errors are normal in coding!
- **Don't skip reading** - Comments are there to help you
- **Don't be afraid to break things** - You can always revert!

## Useful Shortcuts

### VS Code
- `Ctrl/Cmd + S` - Save
- `Ctrl/Cmd + /` - Comment line
- `Ctrl/Cmd + F` - Find
- `Alt + Up/Down` - Move line up/down
- `Ctrl/Cmd + D` - Select next occurrence

### Browser DevTools
- `F12` - Open DevTools
- `Ctrl/Cmd + Shift + C` - Inspect element
- `Ctrl/Cmd + R` - Refresh page
- `Ctrl/Cmd + Shift + R` - Hard refresh

### Terminal
- `cd foldername` - Change directory
- `cd ..` - Go up one level
- `ls` (Mac/Linux) or `dir` (Windows) - List files
- `pwd` - Show current directory

## Congratulations! 🎉

You've successfully set up your Multi-LLM Chat application!

Now you can:
- Chat with multiple AIs simultaneously
- Compare their responses
- Learn from the heavily-commented code
- Build upon it with your own features

**Happy coding!** 🚀

---

### Need More Help?

- 📖 Read the [README.md](README.md)
- 🤝 Check [CONTRIBUTING.md](CONTRIBUTING.md)
- 🐛 [Open an issue](https://github.com/yourusername/multi-llm-chat/issues)
- 💬 Start a [Discussion](https://github.com/yourusername/multi-llm-chat/discussions)
