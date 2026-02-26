document.addEventListener("DOMContentLoaded", () => {
    const audio = document.getElementById("krishnaAudio");
    const playButton = document.getElementById("playBtn");

    if (!audio || !playButton) return;

    audio.autoplay = false;
    audio.pause();

    playButton.addEventListener("click", () => {
        if (audio.paused) {
            audio.play().catch(err => console.log(err));
            playButton.innerHTML = "⏸ Pause 🪈";
        } else {
            audio.pause();
            playButton.innerHTML = "▶ Listen… He’s Here 🪈";
        }
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const names = document.querySelectorAll(".krishna-name");

    names.forEach(name => {
        name.addEventListener("mouseover", () => {
            name.classList.add("glow");
        });

        name.addEventListener("mouseleave", () => {
            name.classList.remove("glow");
        });
    });
});
