const audio = document.getElementById("audio");
const musicName = document.getElementById("music-name");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

let musicList = [
    {
        name: "Construção",
        src: "Construcao.mp3",
        cover: "construcao.png"
    },
    {
        name: "Cálice",
        src: "calice.mp3",
        cover: "calice.png"
    },

];

let currentMusic = 0;

loadMusic(currentMusic);

function loadMusic(index) {
    audio.src = musicList[index].src;
    musicName.textContent = musicList[index].name;
    cover.src = musicList[index].cover;
}

function playMusic() {
    audio.play();
}

function pauseMusic() {
    audio.pause();
}

function nextMusic() {
    currentMusic = (currentMusic + 1) % musicList.length;
    loadMusic(currentMusic);
    playMusic();
}

function prevMusic() {
    currentMusic = (currentMusic - 1 + musicList.length) % musicList.length;
    loadMusic(currentMusic);
    playMusic();
}

// Atualizar barra de progresso
audio.addEventListener("timeupdate", () => {
    const { currentTime, duration } = audio;

    let progressPercent = (currentTime / duration) * 100;
    progress.style.width = progressPercent + "%";

    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = formatTime(duration);
});

// formatar tempo
function formatTime(time) {
    if (isNaN(time)) return "0:00";
    let minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

// clicar na barra
function setProgress(e) {
    const width = e.currentTarget.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

    audio.currentTime = (clickX / width) * duration;
}