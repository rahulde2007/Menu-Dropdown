<h1 align="center">Menu Dropdown</h1>

<p align="center">A compact toggle menu with an origin-aware animated panel and three placeholder bars.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Toggle menu button opens and closes the dropdown panel.
- Dropdown grows from its top-center origin with a 250ms open and 150ms close transition.
- Panel contains three grey placeholder bars with the reference widths and spacing.
- Responsive centered stage on a pure-black page with a rounded `#141414` container.
- Respects reduced-motion preferences.
- No build step, package installation, or external library required.

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Setup

1. Open the `Menu Dropdown` project folder.
2. Open `index.html` in a modern web browser.
3. Click `Toggle menu` to close or reopen the panel.

## Integration Guide

Include the stylesheet and script, then keep the component structure and class names used by the animation:

```html
<link rel="stylesheet" href="style.css">

<div class="component-shell">
  <div class="preview-stage">
    <div class="stage-inner p2-stage-inner">
      <button type="button" class="btn-animate" id="menuToggle" aria-controls="dropdownPanel" aria-expanded="true">
        Toggle menu
      </button>
      <div class="surface p2-dropdown is-open" id="dropdownPanel" aria-hidden="false">
        <div class="skeleton s1"></div>
        <div class="skeleton s2"></div>
        <div class="skeleton s3"></div>
      </div>
    </div>
  </div>
</div>

<script src="script.js"></script>
```

Keep the `.component-shell` and `.preview-stage` wrappers to preserve the centered `#141414` container and dark preview background.

## Customization

Edit the CSS variables in `style.css` to tune the component:

- `--p2-open-dur` and `--p2-close-dur` set the opening and closing durations.
- `--p2-pre-scale` and `--p2-closing-scale` set the start and closing scales.
- `--p2-origin` sets the transform origin.
- `--p2-ease` sets the transition easing.
- `.p2-dropdown` controls the panel dimensions, background, border, and radius.
- `.p2-dropdown .s1`, `.s2`, and `.s3` control the placeholder bar dimensions and positions.
- `.component-shell` and `.preview-stage` control the outer layout and backgrounds.

The `.p2-dropdown.is-open` and `.p2-dropdown.is-closing` states are managed by `script.js`; keep the panel and toggle IDs when integrating.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
