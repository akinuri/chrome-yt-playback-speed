// Passes the saved speed to page.js, and saves speed changes made in YouTube's player
let saveTimer;

/** @param {number} speed */
function sendSpeed(speed) {
    // Earlier versions could save up to 4x
    document.dispatchEvent(new CustomEvent("playback-speed-set", { detail: Math.min(speed, 2) }));
}

document.addEventListener("playback-speed-changed", (e) => {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => chrome.storage.local.set({ playbackSpeed: e.detail }), 200);
});

chrome.storage.onChanged.addListener((changes) => {
    if (changes.playbackSpeed) {
        sendSpeed(changes.playbackSpeed.newValue ?? 1);
    }
});

chrome.storage.local.get({ playbackSpeed: 1 }).then((saved) => sendSpeed(saved.playbackSpeed));
