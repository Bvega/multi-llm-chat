# Contributing to Multi-LLM Chat 🤝

Thank you for your interest in contributing! This guide will help you get started, especially if you're new to open source.

## 🌱 For Beginners

### What is Git?
Git is a version control system that helps track changes in your code. Think of it like a "save point" system in video games - you can always go back to previous versions.

### What is GitHub?
GitHub is a website that hosts Git repositories online, making it easy to collaborate with others.

### First Time Contributing?
No worries! Here's a simple process:

1. **Fork the repository** (creates your own copy)
2. **Clone your fork** to your computer
3. **Make your changes**
4. **Commit your changes** (save them with a message)
5. **Push to GitHub** (upload your changes)
6. **Create a Pull Request** (ask to merge your changes)

## 🚀 Getting Started

### Prerequisites
- Basic knowledge of HTML, CSS, and JavaScript
- A text editor (VS Code recommended)
- Git installed on your computer
- A GitHub account

### Setup Development Environment

1. **Fork this repository**
   - Click the "Fork" button in the top-right of the GitHub page

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/multi-llm-chat.git
   cd multi-llm-chat
   ```

3. **Open in your editor**
   ```bash
   code .  # If using VS Code
   ```

4. **Test the app**
   - Open `index.html` in your browser
   - Add your API keys
   - Try sending messages

## 📝 Making Changes

### Code Style Guidelines

**JavaScript:**
- Use `const` and `let`, avoid `var`
- Use descriptive variable names
- Add comments to explain complex logic
- Follow the existing code style

**CSS:**
- Use CSS variables for colors and spacing
- Keep selectors specific but not overly complex
- Group related styles together
- Add comments for sections

**HTML:**
- Use semantic HTML5 elements
- Add `aria-` labels for accessibility
- Keep structure clean and organized

### Comment Guidelines

Since this is a tutorial project, comments are crucial!

**Good Comment:**
```javascript
// Convert the API response to JSON format
// This allows us to access the data as a JavaScript object
const data = await response.json();
```

**Bad Comment:**
```javascript
// Get data
const data = await response.json();
```

### Commit Message Format

Use clear, descriptive commit messages:

```
[Type] Short description

Longer explanation if needed
- Bullet points for multiple changes
- Keep lines under 72 characters

Fixes #123
```

**Types:**
- `[Feature]` - New feature
- `[Fix]` - Bug fix
- `[Docs]` - Documentation changes
- `[Style]` - Code style changes (formatting, etc.)
- `[Refactor]` - Code refactoring
- `[Test]` - Adding or updating tests
- `[Chore]` - Maintenance tasks

**Examples:**
```
[Feature] Add dark mode toggle

Implements a dark mode theme switcher in the header.
- Adds toggle button
- Updates CSS variables
- Saves preference to localStorage

Closes #42
```

## 🎯 What to Contribute

### Good First Issues

Perfect for beginners:
- Fix typos in documentation
- Improve comments and explanations
- Add more examples to README
- Enhance CSS styling
- Add input validation

### Feature Ideas

More advanced contributions:
- Dark mode implementation
- Markdown rendering for AI responses
- Conversation search functionality
- Export to different formats (PDF, Markdown)
- Add more AI models
- Implement rate limiting
- Add user authentication
- Create backend server
- Add automated tests

### Bug Fixes

Found a bug? Great!
1. Check if it's already reported in Issues
2. If not, create a new Issue describing:
   - What happened
   - What you expected to happen
   - Steps to reproduce
   - Browser and OS version

## 🔍 Testing Your Changes

Before submitting:

1. **Test in multiple browsers**
   - Chrome
   - Firefox
   - Safari (if on Mac)
   - Edge

2. **Check console for errors**
   - Open browser DevTools (F12)
   - Look for red errors in Console

3. **Test all features**
   - Send messages
   - Toggle models on/off
   - Save and export conversations
   - API key management

4. **Check responsive design**
   - Resize browser window
   - Test on mobile device if possible

## 📤 Submitting Your Changes

### Creating a Pull Request

1. **Push your changes to GitHub**
   ```bash
   git push origin main
   ```

2. **Go to your fork on GitHub**

3. **Click "New Pull Request"**

4. **Fill out the template:**
   - What does this PR do?
   - Why is this change needed?
   - How has this been tested?
   - Screenshots (if UI changes)

5. **Wait for review**
   - Maintainers will review your code
   - They may request changes
   - Make changes if needed and push again

### Pull Request Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Documentation update
- [ ] Code refactoring

## Testing
How did you test these changes?

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows project style guidelines
- [ ] Comments added for complex logic
- [ ] Tested in multiple browsers
- [ ] Documentation updated
- [ ] No console errors
```

## 🎓 Learning Resources

### Git & GitHub
- [GitHub Guides](https://guides.github.com/)
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [First Contributions](https://github.com/firstcontributions/first-contributions)

### JavaScript
- [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [JavaScript.info](https://javascript.info/)
- [Eloquent JavaScript](https://eloquentjavascript.net/)

### HTML & CSS
- [MDN HTML Basics](https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics)
- [CSS Tricks](https://css-tricks.com/)
- [Flexbox Froggy](https://flexboxfroggy.com/) (Learn Flexbox)

### APIs
- [Working with APIs](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Client-side_web_APIs/Introduction)
- [Fetch API Tutorial](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)

## 💬 Getting Help

- **Questions?** Open a Discussion on GitHub
- **Found a bug?** Open an Issue
- **Need clarification?** Comment on existing Issues/PRs
- **Stuck?** Don't hesitate to ask! We're here to help

## 🌟 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Provide constructive feedback
- Focus on the code, not the person
- Have fun and learn together!

## 🎉 Thank You!

Every contribution, no matter how small, is valuable. Thank you for helping make this project better!

---

**Happy coding! 🚀**
