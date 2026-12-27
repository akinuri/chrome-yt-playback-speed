const slider = document.getElementById("speed");
const output = document.getElementById("value");
const resetButton = document.getElementById("reset");

function showSpeed() {
    output.textContent = `${slider.valueAsNumber.toFixed(2)}x`;
    resetButton.disabled = slider.valueAsNumber === 1;
}

function saveSpeed() {
    showSpeed();
    chrome.storage.local.set({ playbackSpeed: slider.valueAsNumber });
}

chrome.storage.local.get({ playbackSpeed: 1 }).then((saved) => {
    slider.value = saved.playbackSpeed;
    showSpeed();
    slider.disabled = false;
});

slider.addEventListener("input", saveSpeed);

resetButton.addEventListener("click", () => {
    slider.value = 1;
    saveSpeed();
});

document.addEventListener(
    "wheel",
    (e) => {
        e.preventDefault();
        if (slider.disabled || e.deltaY === 0) {
            return;
        }
        if (e.deltaY < 0) {
            slider.stepUp();
        } else {
            slider.stepDown();
        }
        saveSpeed();
    },
    { passive: false }
);
