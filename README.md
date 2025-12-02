# 🕷️⚡ Avengers Scientific Calculator

A powerful scientific calculator web application inspired by Marvel's greatest heroes: Spider-Man, Iron Man, and Dexter! Features a dynamic superhero aesthetic with red, blue, and gold accents, advanced mathematical functions, and 100% calculation accuracy.

![Avengers Calculator](https://img.shields.io/badge/Avengers-Scientific-red?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Scientific](https://img.shields.io/badge/Scientific-Calculator-blue?style=flat-square)
![Superhero](https://img.shields.io/badge/Superhero-Theme-gold?style=flat-square)

## 🎯 Features

### Core Functionality
- **Basic Operations**: Addition, subtraction, multiplication, division, percentage
- **Scientific Functions**: Trigonometric (sin, cos, tan), logarithmic (log, ln), exponential (eˣ)
- **Advanced Math**: Square root, power functions (x², x³, xʸ), factorial, reciprocal
- **Constants**: π (pi) and e with high precision
- **Memory Functions**: Store, recall, clear, and add to memory (MC, MR, MS, M+)

### Special Features
- **Dual Mode**: Switch between Basic and Scientific calculator modes
- **High Precision**: 100% accurate calculations with proper floating-point handling
- **Parentheses Support**: Complex expression evaluation with parentheses
- **Error Handling**: Proper error states and recovery
- **Avengers Theme**: Dynamic superhero aesthetic combining Spider-Man (red/blue), Iron Man (gold/silver), and Dexter (strategic precision)
- **Modern UI**: Smooth animations, hover effects, and fully responsive design
- **Keyboard Support**: Full keyboard input support for efficient use
- **Energy Effects**: Animated energy particles inspired by superhero powers
- **Accessibility**: Focus indicators and reduced motion support

## 🚀 Installation & Setup

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: A local web server for enhanced experience

### Quick Start

#### Method 1: Direct Opening (Simplest)
1. **Clone or Download** this repository
   ```bash
   git clone https://github.com/yourusername/avengers-calculator.git
   cd avengers-calculator
   ```
2. **Open in Browser**: Double-click `index.html` or drag it into your browser
3. **Start Calculating!** 🕷️⚡

#### Method 2: Local Server (Recommended)
For the best experience with all features:

```bash
# Using Python 3 (Recommended)
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js with http-server
npx http-server

# Using PHP
php -S localhost:8000

# Using Ruby
ruby -run -e httpd . -p 8000
```

4. **Open Browser**: Navigate to `http://localhost:8000`

### 🛠️ Development Setup

#### For Contributors
1. **Fork** this repository
2. **Clone** your fork:
   ```bash
   git clone https://github.com/yourusername/avengers-calculator.git
   cd avengers-calculator
   ```
3. **Install** development dependencies (if any):
   ```bash
   npm install  # if package.json exists
   ```
4. **Start** development server:
   ```bash
   npm start  # or use any of the server commands above
   ```
5. **Open** `http://localhost:8000` in your browser

#### Project Structure
```
avengers-calculator/
│
├── index.html          # Main calculator interface
├── styles.css          # Avengers superhero theme & responsive styles
├── script.js           # Scientific calculator logic
├── README.md           # This documentation
├── LICENSE             # MIT license
├── .gitignore          # Git ignore rules
└── test.html          # Test file for development
```

## 📁 Project Structure

```
dexter-calculator/
│
├── index.html          # Main HTML structure
├── styles.css          # Dexter theme styling
├── script.js           # Calculator logic and interactions
└── README.md           # This documentation
```

## 🎨 Design Philosophy

The calculator draws inspiration from the Dexter Morgan character:
- **Dark Theme**: Deep blacks and grays representing the night
- **Blood Red Accents**: Crimson highlights symbolizing the "Dark Passenger"
- **Forensic Typography**: Courier Prime font for that technical, evidence-room feel
- **Subtle Animations**: Smooth transitions without being distracting
- **Crime Scene Atmosphere**: Blood splatter effects and atmospheric gradients

## ⌨️ Usage

### Mode Switching
- Click "Basic" for standard calculator operations
- Click "Scientific" for advanced mathematical functions

### Mouse/Touch Controls

#### Basic Mode
- Click number buttons (0-9) to input digits
- Click operator buttons (+, -, *, /, %) for operations
- Click "=" to calculate results
- Click "AC" to clear everything
- Click "DEL" to delete the last digit

#### Scientific Mode
- **Trigonometric**: sin, cos, tan and their inverses (sin⁻¹, cos⁻¹, tan⁻¹)
- **Logarithmic**: log₁₀ (log), natural log (ln)
- **Exponential**: eˣ (exp), power functions (x², x³, xʸ)
- **Other**: √ (sqrt), n! (factorial), 1/x (reciprocal)
- **Constants**: π (pi), e
- **Memory**: MC (clear), MR (recall), MS (store), M+ (add)
- **Parentheses**: ( and ) for complex expressions

### Keyboard Controls
- **Numbers**: 0-9 keys
- **Operators**: +, -, *, /, %, (, ) keys
- **Calculate**: Enter or = key
- **Clear**: Escape key
- **Delete**: Backspace key

### Scientific Examples
- `sin(30)` = 0.5 (sine of 30 degrees)
- `log(100)` = 2 (log base 10 of 100)
- `ln(e)` = 1 (natural log of e)
- `√(16)` = 4 (square root of 16)
- `5!` = 120 (factorial of 5)
- `π * 2` = 6.283185307 (pi times 2)

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic structure and accessibility
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript**: No frameworks, pure calculator logic with high precision math

### Key Features
- **Dual Mode System**: Switchable basic and scientific calculator modes
- **High Precision Math**: JavaScript Math library with proper floating-point handling
- **Expression Parser**: Custom expression evaluation for complex calculations
- **Memory Management**: Full memory operations (store, recall, clear, add)
- **Constants Library**: High-precision π and e values
- **Scientific Functions**: Complete trigonometric, logarithmic, and exponential functions
- **Error Handling**: Comprehensive error states and recovery mechanisms
- **Animation System**: CSS-based animations for button presses and calculations
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### Mathematical Accuracy
- **Trigonometric Functions**: Degree-based input with automatic radian conversion
- **Precision Handling**: Scientific notation for very large/small numbers
- **Factorial Calculation**: Iterative implementation for large factorials
- **Floating Point**: Proper handling of floating-point precision issues

### Browser Support
- Chrome 70+
- Firefox 65+
- Safari 12+
- Edge 79+

## 🎭 The Dexter Theme

### Color Palette
- **Spider-Man Red**: Heroic red (#E23636)
- **Spider-Man Blue**: Trustworthy blue (#1E3A8A)
- **Iron Man Gold**: Powerful gold (#FFD700)
- **Iron Man Silver**: Sleek silver (#C0C0C0)
- **Dexter Precision**: Strategic crimson (#8B0000)
- **Background**: Dark cosmic gradient
- **Text**: Bright white (#ffffff) and golden accents

### Visual Effects
- Gradient backgrounds for depth
- Box shadows for 3D effect
- Animated blood splatters
- Glowing text effects
- Smooth hover transitions

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

### Development Setup
1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/dexter-calculator.git`
3. Make changes
4. Test in multiple browsers
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the Dexter TV series
- Icons and design elements created for this project
- Special thanks to the web development community

## 🤝 Contributing

We welcome contributions from fellow heroes! Here's how you can help:

### Ways to Contribute
- 🐛 **Report Bugs**: Found an issue? [Open an issue](https://github.com/yourusername/avengers-calculator/issues)
- 💡 **Suggest Features**: Have an idea? [Start a discussion](https://github.com/yourusername/avengers-calculator/discussions)
- 🔧 **Code Contributions**: Fix bugs or add features via pull requests
- 📖 **Documentation**: Improve docs, add examples, or translate

### Development Process
1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-new-function`
3. **Make** your changes and test thoroughly
4. **Commit** with clear messages: `git commit -m "Add: New superhero calculation feature"`
5. **Push** to your branch: `git push origin feature/amazing-new-function`
6. **Open** a Pull Request

### Code Style
- Follow existing code formatting
- Add comments for complex logic
- Test all new features
- Ensure responsive design works on all devices

## 📋 Issues & Support

### 🐛 Bug Reports
When reporting bugs, please include:
- Browser and version
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

### 💡 Feature Requests
For new features, please:
- Check if the feature already exists
- Describe the use case clearly
- Explain why it would benefit users

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

### Heroes & Inspiration
- **Spider-Man**: For agile and precise calculations 🕷️
- **Iron Man**: For high-tech mathematical power ⚡
- **Dexter**: For strategic precision and analysis 🩸

### Special Thanks
- Marvel Comics for the inspiration
- The web development community
- All contributors and users

---

*"With great power comes great calculation!"*

🕷️⚡🩸 **Avengers Assemble!** - Heroes united in mathematical excellence.

---

## 📊 Project Stats

![GitHub stars](https://img.shields.io/github/stars/yourusername/avengers-calculator?style=social)
![GitHub forks](https://img.shields.io/github/forks/yourusername/avengers-calculator?style=social)
![GitHub issues](https://img.shields.io/github/issues/yourusername/avengers-calculator)
![GitHub PRs](https://img.shields.io/github/issues-pr/yourusername/avengers-calculator)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🔗 Links

- [Live Demo](https://yourusername.github.io/avengers-calculator/)
- [Documentation](https://github.com/yourusername/avengers-calculator/wiki)
- [Discussions](https://github.com/yourusername/avengers-calculator/discussions)
- [Issues](https://github.com/yourusername/avengers-calculator/issues)
