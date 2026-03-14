# Project Overview

## English
This project provides a comprehensive overview of DNI (Digital Network Infrastructure) theory. It includes theoretical explanations, practical examples, and resources to help users understand the fundamentals and advanced concepts of digital networking. The content is suitable for students, educators, and professionals interested in network technologies.

## Polski
Ten projekt zawiera kompleksowy przegląd teorii DNI (Cyfrowa Infrastruktura Sieciowa). Obejmuje wyjaśnienia teoretyczne, praktyczne przykłady oraz zasoby pomagające zrozumieć podstawy i zaawansowane zagadnienia sieci cyfrowych. Materiały są przeznaczone dla studentów, nauczycieli oraz profesjonalistów zainteresowanych technologiami sieciowymi.


## Key JavaScript Functions (EN)
Below are the most important functions used in `script.js` and why they were written this way.

- **`animateRing()`**
  - Creates a smooth trailing “ring” effect that follows the cursor with a slight delay.
  - Uses `requestAnimationFrame()` and a simple easing formula (`current += (target - current) * factor`) for smooth, performant animation.

- **`resizeCanvas()`**
  - Resizes the `<canvas>` to always match the viewport size.
  - Called on `resize` events so the background animation stays crisp and covers the entire screen.

- **`drawBalls()`**
  - Renders soft, floating balls using radial gradients and moves them each frame.
  - Uses `requestAnimationFrame()` for smooth animation and keeps calculations simple for good performance.

- **`generateGreeting()`**
  - Handles the interactive greeting demo: reads input, validates it, and updates the output with a randomized message.
  - Uses a list of templates and replaces `{name}` to keep the greeting logic simple and easy to extend.

- **`incrementCounter()`**
  - Updates the global click counter and triggers a small “bump” animation.
  - Keeps click-counting logic separate so it can be reused by both buttons and other interactive elements.

These functions are written as small, focused pieces of logic to keep the code easy to read, maintain, and extend.