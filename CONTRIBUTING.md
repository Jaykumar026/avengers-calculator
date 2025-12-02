# 🤝 Contributing to Avengers Scientific Calculator

Thank you for your interest in contributing to the Avengers Scientific Calculator! We welcome contributions from developers of all skill levels. This document provides guidelines and information for contributors.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Development Guidelines](#development-guidelines)
- [Testing](#testing)
- [Submitting Changes](#submitting-changes)
- [Community](#community)

## 🤟 Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. By participating, you agree to:

- Be respectful and inclusive
- Focus on constructive feedback
- Accept responsibility for mistakes
- Show empathy towards other community members
- Help create a positive environment

## 🚀 Getting Started

### Prerequisites
- Git
- A modern web browser
- Basic knowledge of HTML, CSS, and JavaScript
- Optional: Node.js for development tools

### Quick Setup
1. **Fork** the repository on GitHub
2. **Clone** your fork:
   ```bash
   git clone https://github.com/yourusername/avengers-calculator.git
   cd avengers-calculator
   ```
3. **Create** a branch for your changes:
   ```bash
   git checkout -b feature/your-feature-name
   ```
4. **Start** developing!

## 🛠️ Development Setup

### Local Development Server
```bash
# Using Python (recommended)
python -m http.server 8000

# Using Node.js
npx http-server

# Using any other static server
```

### Development Tools
- **Browser DevTools**: For debugging and testing
- **ESLint**: Code linting (if configured)
- **Prettier**: Code formatting (if configured)
- **Git**: Version control

## 💡 How to Contribute

### Types of Contributions
- 🐛 **Bug Fixes**: Fix existing issues
- ✨ **Features**: Add new functionality
- 📚 **Documentation**: Improve docs or add examples
- 🎨 **UI/UX**: Improve design and user experience
- 🧪 **Tests**: Add or improve tests
- 🌐 **Localization**: Add translations

### Finding Issues to Work On
- Check the [Issues](https://github.com/yourusername/avengers-calculator/issues) page
- Look for issues labeled `good first issue` or `help wanted`
- Comment on issues you'd like to work on to avoid duplicate work

## 📝 Development Guidelines

### Code Style
- Use consistent indentation (2 spaces)
- Follow existing naming conventions
- Write clear, descriptive variable names
- Add comments for complex logic
- Keep functions small and focused

### HTML Guidelines
```html
<!-- Good -->
<button class="btn function" data-action="function" data-function="sin">
  sin
</button>

<!-- Avoid -->
<button onclick="calculateSin()">sin</button>
```

### CSS Guidelines
```css
/* Good */
.btn-hero {
  background: var(--spider-red);
  transition: all 0.3s ease;
}

/* Avoid */
.btn {background:red;transition:all 0.3s}
```

### JavaScript Guidelines
```javascript
// Good
function calculateTrigonometric(func, value) {
  const radians = value * (Math.PI / 180);
  return Math[func](radians);
}

// Avoid
function calcTrig(f,v){return Math[f](v*Math.PI/180)}
```

### Commit Messages
Follow conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `chore`

Examples:
```
feat: add dark mode toggle
fix: correct trigonometric calculations
docs: update installation instructions
style: format CSS with consistent spacing
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Basic arithmetic operations work correctly
- [ ] Scientific functions (sin, cos, tan, log, etc.) are accurate
- [ ] Memory functions (MC, MR, MS, M+) work properly
- [ ] Both Basic and Scientific modes function correctly
- [ ] Responsive design works on mobile, tablet, and desktop
- [ ] Keyboard input works as expected
- [ ] Error handling displays appropriate messages

### Cross-Browser Testing
Test on:
- Chrome/Chromium
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📤 Submitting Changes

### Pull Request Process
1. **Update** your branch with the latest changes from main:
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. **Test** your changes thoroughly

3. **Commit** your changes:
   ```bash
   git add .
   git commit -m "feat: add amazing new feature"
   ```

4. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create** a Pull Request:
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill out the PR template
   - Submit!

### Pull Request Template
When creating a PR, include:
- **Description**: What changes were made and why
- **Type of Change**: Bug fix, feature, documentation, etc.
- **Testing**: How the changes were tested
- **Screenshots**: If UI changes were made
- **Breaking Changes**: If any existing functionality was changed

## 🌟 Recognition

Contributors will be:
- Listed in the repository's contributor list
- Mentioned in release notes
- Recognized in the project's acknowledgments
- Eligible for special "Avengers Contributor" status

## 📞 Getting Help

If you need help:
- 📖 Check the [README](README.md) first
- 🔍 Search existing [issues](https://github.com/yourusername/avengers-calculator/issues)
- 💬 Ask in [discussions](https://github.com/yourusername/avengers-calculator/discussions)
- 📧 Contact the maintainers

## 🎯 Best Practices

### Do's ✅
- Test your changes thoroughly
- Follow the existing code style
- Write clear commit messages
- Keep PRs focused and small
- Be responsive to feedback
- Help review other PRs

### Don'ts ❌
- Don't commit directly to main branch
- Don't include unrelated changes in your PR
- Don't ignore failing tests
- Don't merge your own PRs without review
- Don't be discouraged by feedback - it's constructive!

## 🏆 Hero Recognition Program

Outstanding contributors may receive:
- **Iron Contributor** badge 🥇
- **Spider Developer** recognition 🕷️
- **Avengers Hall of Fame** listing
- Special mentions in releases

---

*"With great power comes great responsibility... and great code!"*

Thank you for contributing to the Avengers Scientific Calculator! 🕷️⚡🩸
