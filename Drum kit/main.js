const sounds = {
    65: "sounds/clap.wav",
    83: "sounds/hihat.wav",
    68: "sounds/kick.wav",
    70: "sounds/openhat.wav",
    71: "sounds/boom.wav",
    72: "sounds/ride.wav",
    74: "sounds/snare.wav",
    75: "sounds/tom.wav",
    76: "sounds/tink.wav"
};
const keys = document.querySelectorAll('.key');

keys.forEach(function(key) {
    key.addEventListener("click", function() {
        key.classList.add("playing");
        const sound = new Audio(sounds[key.dataset.key]);
        sound.play();
        key.addEventListener("transitionend", function() {
            key.classList.remove("playing");
        });
    });
});
document.addEventListener("keydown", function(event) {
    const key = document.querySelector(`.key[data-key="${event.keyCode}"]`);
    if (!key) return;
    key.classList.add("playing");
    const sound = new Audio(sounds[event.keyCode]);
    sound.play();
    key.addEventListener("transitionend", function() {
            key.classList.remove("playing");
        });
});
