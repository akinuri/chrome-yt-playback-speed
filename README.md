# YouTube Playback Speed

Chrome extension that plays every YouTube video at one speed. Set it once and it applies to all tabs and new videos.

## Install (unpacked)
1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Reload any YouTube tabs that were already open.

## Usage
Click the extension icon and drag the slider, or scroll over the popup. Range is 0.25x to 4x.

This overrides YouTube's own speed menu and shortcuts. Live streams always play at 1x, since going faster makes them stall.

## How it works
[content.js](content.js) sets the saved speed on every video and reapplies it whenever YouTube changes it.

It runs only on `www.youtube.com`. The speed is stored locally. No data is collected and no network requests are made.

## Files
- [manifest.json](manifest.json) - extension manifest (MV3)
- [content.js](content.js) - the content script
- [popup.html](popup.html), [popup.css](popup.css), [popup.js](popup.js) - the speed slider
- [icons/](icons) - extension icons
- [store/](store) - Chrome Web Store listing text and images
