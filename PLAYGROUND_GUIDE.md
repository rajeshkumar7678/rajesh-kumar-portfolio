# Dev Playground - Technical Documentation

Welcome to the **Dev Playground**! This document provides a detailed explanation of every tool featured in the portfolio's playground, including what it does and how it's implemented under the hood.

---

## 🎨 Design Tools

### 1. Color Palette Generator

- **Functionality**: Allows users to pick a base color (via hex or color picker) and generates 8 harmonious shades ranging from light to dark.
- **Implementation**:
  - Uses **React Native State** (`useState`) to track the base hex color.
  - **Logic**: Converts the hex color to RGB and applies a multiplier (from 0.2 to 1.8) to the R, G, and B components to create lighter and darker variations.
  - **Features**: Includes a "Random" color generator using `Math.random()`.

### 2. Box Shadow Generator

- **Functionality**: An interactive interface to create CSS `box-shadow` properties with live visual feedback.
- **Implementation**:
  - Manages 6 parameters: Horizontal Offset, Vertical Offset, Blur, Spread, Color, and Opacity.
  - **Dynamic Styles**: Uses React state to update a CSS string template: `` `${hOffset}px ${vOffset}px ${blur}px ${spread}px rgba(${r}, ${g}, ${b}, ${opacity})` ``.
  - **Preview**: Directly applies the generated shadow string to a preview `div` using inline styles.

---

## 🛠️ Developer Utilities

### 3. JSON Formatter

- **Functionality**: Beautifies or minifies JSON strings while validating the syntax.
- **Implementation**:
  - **Parsing**: Uses the native `JSON.parse()` to validate the input.
  - **Formatting**: Uses `JSON.stringify(parsed, null, 2)` for "Beautify" (pretty-printing) and `JSON.stringify(parsed)` for "Minify".
  - **Error Handling**: Wraps the logic in a `try...catch` block to display syntax errors in real-time.

### 4. Regex Tester

- **Functionality**: Tests regular expressions against a string, highlighting matches and capturing groups.
- **Implementation**:
  - **Engine**: Uses JavaScript's native `new RegExp(pattern, flags)` constructor.
  - **Matching**: Employs `String.matchAll()` to extract all matches, indices, and captured groups.
  - **Validation**: Includes error handling to catch invalid regex patterns entered by the user.

### 5. API Tester

- **Functionality**: A mini "Postman" for making quick client-side REST API requests (GET, POST, PUT, DELETE).
- **Implementation**:
  - **Fetch API**: Uses the browser's `fetch()` API to send requests.
  - **State Management**: Tracks loading states, response data, and HTTP status codes (e.g., 200, 404).
  - **UI**: Renders a formatted JSON preview of the response.

### 6. UUID Generator

- **Functionality**: Generates unique, bulk RFC4122 v4 identifiers for projects.
- **Implementation**:
  - **Algorithm**: A custom implementation that replaces placeholders (`x` and `y`) in a UUID template with random hexadecimal characters, ensuring v4 compliance (e.g., the `4` in `4xxx`).
  - **Batching**: Uses `Array.from()` to generate multiple IDs at once based on user input.

### 7. PX to REM Converter

- **Functionality**: Converts pixel values to REM based on a customizable base font size (default 16px).
- **Implementation**:
  - **Math**: Simple division logic: `px / baseSize`.
  - **Features**: Live calculation as the user types, with a "Copy to Clipboard" shortcut.

### 8. Git Commit Generator

- **Functionality**: Helps developers write standardized commit messages following the **Conventional Commits** specification.
- **Implementation**:
  - **Structure**: Predefined types (`feat`, `fix`, `docs`, etc.) are mapped to buttons.
  - **Template**: Joins the selected type, an optional scope, and a description into a string: `type(scope): subject`.

---

## ⚡ Productivity Tools

### 9. Pomodoro++

- **Functionality**: A focus timer with 25/5/15 minute modes and a dynamic visual progress ring.
- **Implementation**:
  - **Timer Logic**: Uses `setInterval` within a `useEffect` hook to decrement the `timeLeft` state every second.
  - **Visuals**: Uses **Framer Motion** for the progress ring animation and `stroke-dashoffset` calculations to fill the circle as time passes.

### 10. Dev Scratchpad

- **Functionality**: A simple, browser-saved text area for temporary notes or snippets.
- **Implementation**:
  - **Persistence**: Uses `localStorage` to save and load data, ensuring notes survive page refreshes and browser restarts.
  - **Export**: Generates a `.txt` file using `Blob` and `URL.createObjectURL` for downloading the content.

---

## 📚 References

### 11. Big-O Complexity Visualizer

- **Functionality**: An interactive reference for common algorithms and their complexities.
- **Implementation**:
  - **Data Mapping**: A static object mapping algorithm names to their Big-O notation, descriptions, and "Growth Scales".
  - **Comparison**: A bar chart comparing growth rates (Constant vs. Linear vs. Exponential) using CSS transitions.

### 12. HTTP Status Cheat Sheet

- **Functionality**: A searchable reference for HTTP status codes (2xx, 4xx, 5xx) with specific use cases.
- **Implementation**:
  - **Search**: Implements a real-time `filter()` on a static dataset of 10+ common status codes.
  - **Categorization**: Groups codes by type (Success, Client Error, Server Error) with semantic color coding.

---

## ⚙️ Core Playground Architecture

- **Routing**: Uses **Deep Linking** via URL hashes (e.g., `/playground#json`).
- **Performance**: The `tools` array is memoized with `useMemo` to prevent unnecessary re-renders.
- **Visuals**: Powered by **Lucide React** for icons and **Framer Motion** for smooth transitions between tools.
- **Styling**: Built with **Tailwind CSS** using a custom design system for a premium, glassmorphic look.
