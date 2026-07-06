# AlphaCalc - Premium Glassmorphic Calculator

AlphaCalc is a modern, responsive, and highly aesthetic calculator web application built with HTML5, CSS3, and JavaScript. It features a frosted-glass (glassmorphic) interface, smooth animations, dynamic floating background orbs, dark/light theme switching, and full keyboard control bindings.

This project was built for **CodeAlpha Internship Task 2: Build a Calculator**.

## ✨ Features

- **Standard Operations**: Supports addition (+), subtraction (−), multiplication (×), and division (÷).
- **Advanced Controls**: Includes clear all (AC), delete/backspace (⌫), sign toggle (±), and percentage calculation (%).
- **Premium Aesthetics**:
  - Glassmorphic panels with `backdrop-filter: blur(20px)`.
  - Floating background decorative orbs with organic translation animations.
  - Active scale transitions on button presses.
- **Dual Themes**: Smooth transitioning Light and Dark modes. The theme preference is cached in browser `localStorage`.
- **Keyboard Friendly**: Bindings map standard physical keys (`0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `Enter`, `Backspace`, `Escape`) to their calculator counterparts with satisfying visual click feedback.
- **Safe Math**: Avoids floating-point precision issues (like `0.1 + 0.2 = 0.30000000000000004`) using a custom precision rounding mechanism.
- **Responsive Layout**: Designed to scale flawlessly on mobile viewports, tablets, and desktops.

## 🚀 How to Run Locally

You don't need any complex dependencies. Simply open the `index.html` file in any web browser, or serve it using a lightweight local server:

### Option 1: Double-click
Double-click `index.html` inside the project folder.

### Option 2: Python HTTP Server (Recommended)
Run the following command in your terminal from the project directory:
```bash
python -m http.server 8000
```
Then open your browser and navigate to `http://localhost:8000`.

## 📁 File Structure

- [index.html](file:///index.html) - Structural semantic HTML5 layout.
- [style.css](file:///style.css) - CSS custom variables, styling, animations, and responsive rules.
- [script.js](file:///script.js) - Calculation engine, keyboard event bindings, and theme switching.
