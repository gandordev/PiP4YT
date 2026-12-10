<div align="center">
  <img src="icons/icon128.png" alt="YouTube Picture-in-Picture Button Logo" width="110" />
  <h1>YouTube Picture-in-Picture Button</h1>
  <p>A lightweight Manifest V3 browser extension that adds a native-style Picture-in-Picture (PiP) button directly inside YouTube's player control bar.</p>

  <p>
    <a href="https://github.com/gandordev/PiP4YT/releases/latest">
      <img src="https://img.shields.io/github/v/release/gandordev/PiP4YT?style=flat-square&label=Release&color=red" alt="Latest Release" />
    </a>
    <a href="LICENSE">
      <img src="https://img.shields.io/badge/License-GPLv3-blue.svg?style=flat-square" alt="License: GPL v3" />
    </a>
    <img src="https://img.shields.io/badge/Manifest-V3-brightgreen.svg?style=flat-square" alt="Manifest V3" />
  </p>
</div>

---

## Overview

Instead of double right-clicking on a YouTube video to trigger Picture-in-Picture, this extension injects a dedicated PiP control right next to YouTube's native player buttons.

## Features

* **Native-Style Player Button:** Injects a centered SVG PiP button into `.ytp-right-controls` matching YouTube's icon proportions and stroke weight.
* **TrustedHTML Safe:** Builds the SVG icon through `document.createElementNS` rather than `.innerHTML` to comply with YouTube's security policies.
* **SPA Navigation Support:** Monitors DOM updates via `MutationObserver` so the button persists across YouTube client-side page transitions.

## Installation

### Option 1: From GitHub Releases (Recommended)

1. Download the latest archive from the **[Releases](https://github.com/gandordev/PiP4YT/releases/latest)** page and extract it to a local folder.
2. Open your browser's extension management page:
   * **Brave:** `brave://extensions`
   * **Microsoft Edge:** `edge://extensions`
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extracted folder.

### Option 2: From Source

```bash
git clone https://github.com/gandordev/PiP4YT.git
```

Follow steps 2–4 above pointing to the cloned directory.

## Project Structure

```text
yt-pip-button/
├── manifest.json
├── content.js
├── LICENSE
├── README.md
└── icons/
    ├── icon16.png
    ├── icon32.png
    ├── icon48.png
    ├── icon96.png
    └── icon128.png
```

## Browser Compatibility

Verified and tested on:

| Browser | Tested Version |
| --- | --- |
| **Brave** | `v1.101.63` |
| **Microsoft Edge** | `158.0.4370.61` |

Should work in other browsers.

## License

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**.
