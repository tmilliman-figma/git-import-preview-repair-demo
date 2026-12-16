# Git import preview repair demo

This is a deliberately broken, dependency-free Node.js app for testing a live preview failure after a Git import.

The first request succeeds. Four seconds later, the app tries to load a missing stylesheet, theme.css, and exits. Subsequent requests wait for that file to load. A repair can add the missing stylesheet in the project root. The page should then load and the button should respond to clicks.

## Local check

Use Node.js 20 or newer. Run `.figma/make/install` and then `.figma/make/dev`. Visit http://localhost:8000/ to start the demo. Set PORT to change the port.
