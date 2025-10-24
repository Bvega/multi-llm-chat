# Multi-LLM Chat Interface 🤖

A simple web-based application that lets you interact with multiple AI models (ChatGPT, Claude, and Gemini) simultaneously. Compare responses, save conversations, and see streaming outputs in real-time!

## 🌟 Features

- **Multi-Model Support**: Interact with ChatGPT, Claude, and Gemini at the same time
- **Streaming Responses**: See AI responses appear in real-time
- **Toggle Models**: Enable/disable specific models as needed
- **Save Conversations**: Store your chats in browser storage
- **Export Functionality**: Download conversations as JSON files
- **Beginner-Friendly Code**: Heavily commented for learning purposes

## 🚀 Quick Start

### Prerequisites

You'll need API keys from:
1. **OpenAI** (for ChatGPT) - [Get your key here](https://platform.openai.com/api-keys)
2. **Anthropic** (for Claude) - [Get your key here](https://console.anthropic.com/settings/keys)
3. **Google AI** (for Gemini) - [Get your key here](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone this repository**
   ```bash
   git clone <your-repo-url>
   cd multi-llm-chat
   ```

2. **Open the app**
   - Simply open `index.html` in your web browser
   - No build process or server needed!

3. **Add your API keys**
   - Click the settings icon in the top-right
   - Enter your API keys
   - Keys are stored securely in your browser (localStorage)

## 📖 How to Use

1. **Enter your API keys** in the settings panel
2. **Toggle on/off** the models you want to use
3. **Type your message** in the input box at the bottom
4. **Press Send** or hit Enter to query all enabled models
5. **Watch responses stream in** from each AI model
6. **Save or Export** your conversations anytime

## 🗂️ Project Structure

```
multi-llm-chat/
├── index.html       # Main HTML file with UI structure
├── styles.css       # All styling and layout
├── app.js          # JavaScript logic and API integrations
├── README.md       # This file
└── .gitignore      # Git ignore rules
```

## 🛠️ Technology Stack

- **HTML5** - Structure
- **CSS3** - Styling with modern flexbox/grid
- **Vanilla JavaScript** - No frameworks needed
- **Fetch API** - For API calls
- **localStorage** - For saving data

## 💡 Learning Resources

This project is designed as a learning tool. Each file contains detailed comments explaining:
- How the code works
- Why certain decisions were made
- Common patterns and best practices
- API integration techniques

## 🔐 Security Notes

- API keys are stored in browser localStorage (not the most secure)
- For production use, implement a backend server to handle API keys
- Never commit your API keys to version control
- The `.gitignore` file protects against accidental commits

## 🤝 Contributing

This is an MVP (Minimum Viable Product). Contributions welcome!

Ideas for improvements:
- Add more AI models
- Implement conversation threading
- Add markdown rendering for responses
- Create a backend server for better security
- Add user authentication
- Implement rate limiting

## 📝 License

MIT License - Feel free to use and modify!

## 🐛 Troubleshooting

**Problem**: APIs not responding
- **Solution**: Check your API keys in settings
- Verify you have credits/quota in your API accounts
- Check browser console for error messages

**Problem**: CORS errors
- **Solution**: Some APIs require backend proxies
- We're using direct API calls which work for these providers

**Problem**: Responses not streaming
- **Solution**: Make sure your browser supports the Fetch API with streaming
- Try using Chrome/Firefox/Edge (latest versions)

## 📞 Support

For issues or questions:
1. Check the code comments
2. Review API documentation:
   - [OpenAI API Docs](https://platform.openai.com/docs)
   - [Anthropic API Docs](https://docs.anthropic.com)
   - [Google AI Docs](https://ai.google.dev/docs)
3. Open an issue on GitHub

---

**Happy coding! 🎉**
