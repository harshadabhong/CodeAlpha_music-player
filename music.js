const tracks = [
    {
        title: "Electric Dreams",
        artist: "The Midnight Chasers",
        src: "tracks/electric-dreams.mp3" 
    },
    {
        title: "Neon City Nights",
        artist: "Synthwave Masters",
        src: "tracks/neon-city-nights.mp3"
    },
    {
        title: "Starlight Drive",
        artist: "Galactic Beats",
        src: "tracks/starlight-drive.mp3"
    },
    {
        title: "Retro Waves",
        artist: "Ocean Drive",
        src: "tracks/retro-waves.mp3"
    },
    {
        title: "Midnight Run",
        artist: "Future Funk",
        src: "tracks/midnight-run.mp3"
    }
];

let currentTrackIndex = 0;
let isPlaying = false;
let isAutoplayEnabled = true;

const audio = new Audio();

// DOM elements
const playPauseBtn = document.querySelector('.play-pause-btn');
const playPauseIcon = playPauseBtn.querySelector('i');
const songTitleText = document.querySelector('.song-title');
const artistNameText = document.querySelector('.artist-name');
const progressBar = document.querySelector('.progress-bar');
const currentTimeDisplay = document.querySelector('.current-time');
const totalDurationDisplay = document.querySelector('.total-duration');
const volumeSlider = document.querySelector('.volume-slider');
const playlistTracksContainer = document.querySelector('.playlist-tracks');
const autoplayCheckbox = document.getElementById('autoplay-checkbox');
const autoplayStatusDisplay = document.getElementById('autoplay-status');

// Initialize Playlist
function loadPlaylist() {
    playlistTracksContainer.innerHTML = '';
    tracks.forEach((track, index) => {
        const trackElement = document.createElement('div');
        trackElement.classList.add('track');
        trackElement.dataset.index = index;
        if (index === currentTrackIndex) {
            trackElement.classList.add('active');
        }

        trackElement.innerHTML = `
            <div class="track-info">${index + 1}. ${track.title} - ${track.artist}</div>
            <i class="fas fa-waveform soundwave-icon"></i>
        `;

        trackElement.addEventListener('click', () => {
            currentTrackIndex = index;
            loadTrack(currentTrackIndex);
            playTrack();
        });

        playlistTracksContainer.appendChild(trackElement);
    });
}

// Load Track
function loadTrack(index) {
    const track = tracks[index];
    audio.src = track.src;
    songTitleText.innerText = track.title;
    artistNameText.innerText = track.artist;
    resetProgress();

    // Update active state in playlist
    document.querySelectorAll('.playlist-tracks .track').forEach(t => t.classList.remove('active'));
    document.querySelector(`.playlist-tracks .track[data-index="${index}"]`).classList.add('active');
}

// Play/Pause
function playTrack() {
    isPlaying = true;
    playPauseIcon.classList.remove('fa-play');
    playPauseIcon.classList.add('fa-pause');
    audio.play();
}

function pauseTrack() {
    isPlaying = false;
    playPauseIcon.classList.remove('fa-pause');
    playPauseIcon.classList.add('fa-play');
    audio.pause();
}

function playPause() {
    if (isPlaying) {
        pauseTrack();
    } else {
        playTrack();
    }
}

// Next/Previous
function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying || isAutoplayEnabled) playTrack();
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
    loadTrack(currentTrackIndex);
    if (isPlaying) playTrack();
}

// Progress Bar & Duration
function resetProgress() {
    progressBar.value = 0;
    currentTimeDisplay.innerText = "0:00";
    totalDurationDisplay.innerText = "0:00";
}

function updateProgress() {
    if (audio.duration) {
        const percentage = (audio.currentTime / audio.duration) * 100;
        progressBar.value = percentage;
        currentTimeDisplay.innerText = formatTime(audio.currentTime);
        totalDurationDisplay.innerText = formatTime(audio.duration);
    }
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

// Event Listeners
playPauseBtn.addEventListener('click', playPause);
document.querySelector('.next-btn').addEventListener('click', nextTrack);
document.querySelector('.prev-btn').addEventListener('click', prevTrack);

audio.addEventListener('timeupdate', updateProgress);

progressBar.addEventListener('input', () => {
    const seekTime = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTime;
});

volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value / 100;
});

// Autoplay Toggle
autoplayCheckbox.addEventListener('change', () => {
    isAutoplayEnabled = autoplayCheckbox.checked;
    autoplayStatusDisplay.innerText = isAutoplayEnabled ? 'ON' : 'OFF';
});

// Handle track end for Autoplay
audio.addEventListener('ended', () => {
    if (isAutoplayEnabled) {
        nextTrack();
    } else {
        pauseTrack();
    }
});

// Initialization
loadPlaylist();
loadTrack(currentTrackIndex);
volumeSlider.value = audio.volume * 100;