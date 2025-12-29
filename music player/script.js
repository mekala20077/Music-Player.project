const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const songs = [
    {
        name: "song1",
        title: "Song One",
        artist: "Artist A",
        src: "music/song1.mp3",
        cover: "images/cover1.jpg"
    },
    {
        name: "song2",
        title: "Song Two",
        artist: "Artist B",
        src: "music/song2.mp3",
        cover: "images/cover2.jpg"
    },
    {
        name: "song3",
        title: "Song Three",
        artist: "Artist C",
        src: "music/song3.mp3",
        cover: "images/cover3.jpg"
    }
];

let songIndex = 0;
let isPlaying = false;

// Load song
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
}

// Play / Pause
function playPause() {
    if (isPlaying) {
        audio.pause();
    } else {
        audio.play();
    }
    isPlaying = !isPlaying;
}

// Next
function nextSong() {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    isPlaying = true;
}

// Previous
function prevSong() {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    audio.play();
    isPlaying = true;
}

// Progress bar update
audio.addEventListener("timeupdate", () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = progressPercent + "%";

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

// Set progress
function setProgress(e) {
    const width = e.target.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
}

// Volume
function setVolume(value) {
    audio.volume = value;
}

// Select from playlist
function selectSong(index) {
    songIndex = index;
    loadSong(songs[index]);
    audio.play();
    isPlaying = true;
}

// Autoplay next
audio.addEventListener("ended", nextSong);

// Format time
function formatTime(time) {
    if (isNaN(time)) return "0:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60).toString().padStart(2, "0");
    return `${minutes}:${seconds}`;
}

// Initial load
loadSong(songs[songIndex]);
