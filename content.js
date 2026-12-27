let speed = null;

/** @param {HTMLVideoElement} video */
function applySpeed(video) {
    if (speed === null) {
        return;
    }
    // Live streams stay at 1x: going faster runs out of buffer and stalls
    const isLive = video.closest(".html5-video-player")?.querySelector(".ytp-live");
    const target = isLive ? 1 : speed;
    if (video.playbackRate !== target) {
        video.playbackRate = target;
    }
}

/** @param {number} value */
function setSpeed(value) {
    speed = value;
    document.querySelectorAll("video").forEach(applySpeed);
}

// YouTube resets the speed between videos, so reapply it whenever it could have changed
for (const type of ["loadedmetadata", "play", "ratechange"]) {
    document.addEventListener(
        type,
        (e) => {
            if (e.target instanceof HTMLVideoElement) {
                applySpeed(e.target);
            }
        },
        true
    );
}

chrome.storage.onChanged.addListener((changes) => {
    if (changes.playbackSpeed) {
        setSpeed(changes.playbackSpeed.newValue ?? 1);
    }
});

chrome.storage.local.get({ playbackSpeed: 1 }).then((saved) => setSpeed(saved.playbackSpeed));
