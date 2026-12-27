// Runs in the page itself, because YouTube's player API isn't reachable from a normal content script.
// Going through the player keeps YouTube's own speed menu in step with the extension.
let speed = null;
let appliedTo = null;

const getPlayer = (video) => video.closest?.(".html5-video-player");
const isAd = (player) => player.classList.contains("ad-showing");

function applySpeed(video) {
    const player = getPlayer(video);
    if (speed === null || !player?.setPlaybackRate || isAd(player)) {
        return;
    }
    const { video_id: id, isLive } = player.getVideoData();
    // Live streams start at 1x: going faster runs out of buffer and stalls
    player.setPlaybackRate(isLive ? 1 : speed);
    appliedTo = id;
}

function readSpeed(video) {
    const player = getPlayer(video);
    if (speed === null || !player?.getPlaybackRate || isAd(player)) {
        return;
    }
    const { video_id: id, isLive } = player.getVideoData();
    const rate = player.getPlaybackRate();
    // Before our speed is applied to a video, changes come from YouTube loading it, not from the user
    if (isLive || id !== appliedTo || rate === speed || rate > 2) {
        return;
    }
    speed = rate;
    document.dispatchEvent(new CustomEvent("playback-speed-changed", { detail: rate }));
}

document.addEventListener("loadedmetadata", (e) => applySpeed(e.target), true);
document.addEventListener("play", (e) => applySpeed(e.target), true);
document.addEventListener("ratechange", (e) => readSpeed(e.target), true);

document.addEventListener("playback-speed-set", (e) => {
    if (e.detail !== speed) {
        speed = e.detail;
        document.querySelectorAll("video").forEach(applySpeed);
    }
});
