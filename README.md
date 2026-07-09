# Tintly

Tintly is a simple color palette generator built with HTML, CSS, and JavaScript. It lets you generate random hex colors, preview them instantly, copy the color code to the clipboard, and view helpful feedback through toast notifications.

## Features

- Generate random hex color codes
- Preview the selected color in a large panel
- Automatically adjust text color for contrast
- Copy the current color code to the clipboard
- Show toast feedback when an action succeeds or fails
- Keyboard shortcut: press the spacebar to generate a new color

## Tech Stack

- HTML
- CSS
- JavaScript

## Project Structure

- index.html — main page structure
- style.css — styling and layout
- scripts/script.js — color generation, clipboard copy, and toast logic
- scripts/animation.js — UI animations

## Getting Started

1. Open the project folder in your browser.
2. Launch index.html directly, or use a simple local server if you prefer.
3. Click Generate to create a new color or press the spacebar.
4. Click Copy to copy the current hex color to your clipboard.

## Usage

- Generate a random color by clicking the Generate button.
- Copy the displayed hex value with the Copy button.
- Use the spacebar as a quick shortcut to generate another color.

## Notes

The app uses a contrast-based color logic so the displayed hex code remains readable on light and dark backgrounds.
