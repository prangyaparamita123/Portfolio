# 🚀 3D Interactive Portfolio

A stunning, modern 3D portfolio website for **Prangya Paramita Pradhan** - a Computer Science student specializing in AI & Machine Learning.

## ✨ Features

### 🎨 Visual Effects
- **3D Floating Elements** - Animated cards that respond to mouse movement
- **Parallax Scrolling** - Depth and dimension through layered animations
- **Neon Cyberpunk Aesthetic** - Futuristic color scheme with glowing effects
- **Smooth Transitions** - Fluid animations throughout the entire experience
- **Custom Cursor** - Interactive cursor that changes on hoverable elements

### 🛠️ Interactive Features
- **Loading Animation** - Dynamic loading screen with progress indicators
- **Theme Toggle** - Light/Dark mode switching with smooth transitions
- **Responsive Design** - Perfect on desktop, tablet, and mobile devices
- **Contact Form** - Functional form with validation and success messages
- **Easter Eggs** - Hidden features for enhanced user engagement

### 📱 Technical Highlights
- **Pure HTML/CSS/JavaScript** - No frameworks required
- **Performance Optimized** - Debounced scroll events and efficient animations
- **Accessibility** - ARIA labels and keyboard navigation support
- **Cross-Browser Compatible** - Works on all modern browsers

## 🚀 Quick Start

### 1. Download Files
Download all files to a folder:
- `index.html` - Main HTML structure
- `styles.css` - All styling and animations
- `script.js` - JavaScript functionality

### 2. Open in Browser
Simply open `index.html` in any modern web browser:
```bash
# Double-click index.html or use:
open index.html  # macOS
start index.html # Windows
```

### 3. Local Development
For local development with live reload:
```bash
# Using Python (Python 3.x)
python -m http.server 8000

# Using Node.js
npx live-server

# Using PHP
php -S localhost:8000
```

Then visit: `http://localhost:8000`

## 📁 File Structure

```
prangya-portfolio/
├── index.html          # Main HTML file with 3D structure
├── styles.css          # CSS with 3D animations and effects
├── script.js           # JavaScript for interactions
└── README.md          # This documentation file
```

## 🎯 Sections Included

1. **🏠 Home** - Hero section with 3D avatar and introduction
2. **👤 About** - Personal information and statistics
3. **🎓 Education** - Timeline of academic achievements
4. **💻 Skills** - Animated skill bars and proficiency levels
5. **🚀 Projects** - Portfolio showcase with hover effects
6. **🏢 Experience** - Professional experience details
7. **📜 Certifications** - Achievement cards with animations
8. **📧 Contact** - Contact form and information

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #00f0ff;    /* Cyan/Teal */
    --secondary-color: #ff00ff;  /* Magenta/Pink */
    --accent-color: #00ff88;     /* Green */
    --bg-color: #050505;         /* Dark background */
}
```

### Content
Update the HTML content in `index.html`:
- Replace text content with your information
- Update project descriptions and technologies
- Modify contact information
- Add/remove sections as needed

### Animations
Customize animation timing in `styles.css`:
```css
/* Adjust animation durations */
.floating-card { animation: float 6s ease-in-out infinite; }
.profile-avatar { animation: rotate3d 10s linear infinite; }
```

## 🎮 User Interactions

### Mouse Interactions
- **Move mouse** - 3D parallax effects on cards and elements
- **Hover elements** - Scale and glow effects
- **Scroll** - Smooth section transitions and animations

### Keyboard Shortcuts
- **P key (3x)** - Activate "Party Mode" with colorful background
- **Enter/Space** - Theme toggle (if focused on toggle button)

### Mobile Interactions
- **Touch scrolling** - Smooth navigation between sections
- **Tap navigation** - Mobile-friendly hamburger menu
- **Responsive layouts** - Optimized for all screen sizes

## 🔧 Browser Support

- **Chrome** (Recommended) - Full feature support
- **Firefox** - Full feature support
- **Safari** - Full feature support
- **Edge** - Full feature support
- **Mobile browsers** - Responsive design support

## 🎯 Performance

- **Loading Time**: ~2-3 seconds on average connections
- **File Size**: ~150KB total (HTML + CSS + JS)
- **Memory Usage**: Minimal, optimized for smooth animations
- **CPU Usage**: Efficient animations with requestAnimationFrame

## 🌟 Features Breakdown

### 3D Effects
- **Floating Cards** - CSS 3D transforms with perspective
- **Depth Layers** - Z-index positioning for 3D feel
- **Rotation Animations** - Smooth 3D rotations on hover
- **Shadow Effects** - Multiple shadow layers for depth

### Animations
- **CSS Transitions** - Smooth property changes
- **Keyframe Animations** - Complex animation sequences
- **JavaScript Triggers** - Scroll-based and interaction animations
- **Performance Optimized** - Hardware acceleration where possible

### Interactions
- **Mouse Tracking** - Custom cursor and parallax effects
- **Scroll Events** - Smooth scrolling and section highlighting
- **Form Validation** - Real-time input validation
- **Theme Switching** - Dynamic CSS-in-JS theme changes

## 🎨 Design Philosophy

This portfolio follows modern web design principles:
- **Minimalist Layout** - Clean, focused design
- **Bold Typography** - High contrast, readable text
- **Neon Aesthetic** - Cyberpunk-inspired color scheme
- **Interactive Elements** - Engaging user experience
- **Mobile First** - Responsive design approach

## 📞 Support

For questions or support:
1. Check the browser console for any errors
2. Ensure all files are in the same directory
3. Verify you're using a modern browser
4. Test with the latest browser version

## 🎉 Enjoy!

This 3D portfolio is designed to showcase technical skills while providing an engaging user experience. Feel free to customize it to match your personal brand and style!

---

**Built with ❤️ using pure web technologies**
**No frameworks, no dependencies, pure performance**