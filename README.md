# YouTube Playback Speed

Chrome extension that plays every YouTube video at one speed. Set it once and it applies to all tabs and new videos.

## Install (unpacked)
1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this folder.
4. Reload any YouTube tabs that were already open.

## Usage
Click the extension icon and drag the slider, or scroll over the popup. Range is 0.25x to 2x.

It stays in step with YouTube's own speed menu: change the speed in either place and the other follows. Live streams start at 1x, since going faster makes them stall. Ads are not affected.

## How it works
[page.js](page.js) sets the saved speed through YouTube's player and notices when you change it there. [content.js](content.js) connects it to the saved setting.

It runs only on `www.youtube.com`. The speed is stored locally. No data is collected and no network requests are made.

## Files
- [manifest.json](manifest.json) - extension manifest (MV3)
- [page.js](page.js) - talks to YouTube's player
- [content.js](content.js) - loads and saves the speed
- [popup.html](popup.html), [popup.css](popup.css), [popup.js](popup.js) - the speed slider
- [icons/](icons) - extension icons
- [store/](store) - Chrome Web Store listing text and images
