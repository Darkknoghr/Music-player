// ===== GRABBING HTML ELEMENTS =====
// Get all the buttons and elements from the HTML so we can use them in JavaScript
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const audioPlayer = document.getElementById('audio-player');
const progressContainer = document.getElementById('progress-container');
const progressBar = document.getElementById('progress-bar');
const title = document.getElementById('song-title');
const cover = document.getElementById('cover-image');
const bgLayer = document.getElementById('background-layer');


// ===== SONG LIST =====
// The song names here must match the file names in the music folder exactly
// For example: if you have "love.mp3", put 'love' here (without the .mp3)
const songs = ['love', 'nonstop', 'not an angel'];

// Track which song is currently selected (0 = first song, 1 = second, etc)
let songIndex = 0;

// Load the first song when the page loads
loadSong(songs[songIndex]);

// ===== MAIN FUNCTIONS =====

// Load a song by updating the title, audio file, cover image, and background
function loadSong(songName) {
    title.innerText = songName;
    audioPlayer.src = `music/${songName}.mp3`;
    cover.src = `images/${songName}.jpg`;
    bgLayer.style.backgroundImage = `url('images/${songName}.jpg')`;
}

// Play the song and update the UI to show it's playing
function playSong() {
    // Add the 'playing' class so the visualizer bars animate
    document.querySelector('.player-card').classList.add('playing');
    
    // Change the play button icon to a pause icon
    playBtn.querySelector('i').classList.remove('fa-play');
    playBtn.querySelector('i').classList.add('fa-pause');
    
    // Start playing the audio
    audioPlayer.play();
}

// Pause the song and update the UI to show it's paused
function pauseSong() {
    // Remove the 'playing' class so the visualizer stops animating
    document.querySelector('.player-card').classList.remove('playing');
    
    // Change the pause button icon back to play
    playBtn.querySelector('i').classList.add('fa-play');
    playBtn.querySelector('i').classList.remove('fa-pause');
    
    // Pause the audio
    audioPlayer.pause();
}

// Go to the previous song in the list
function prevSong() {
    songIndex--; // Decrease the index by 1
    
    // If we're at the start and go back, wrap around to the last song
    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }
    
    loadSong(songs[songIndex]);
    playSong();
}

// Skip to the next song in the list
function nextSong() {
    songIndex++; // Increase the index by 1
    
    // If we reach the end, wrap back to the first song
    if (songIndex > songs.length - 1) {
        songIndex = 0;
    }
    
    loadSong(songs[songIndex]);
    playSong();
}

// Update the progress bar as the song plays
function updateProgress(e) {
    const { duration, currentTime } = e.srcElement;
    const percent = (currentTime / duration) * 100;
    progressBar.style.width = percent + '%';

    // Display the current time in MM:SS format
    let currentMinutes = Math.floor(currentTime / 60);
    let currentSeconds = Math.floor(currentTime % 60);
    if (currentSeconds < 10) { currentSeconds = "0" + currentSeconds; }
    document.getElementById('current-time').innerText = `${currentMinutes}:${currentSeconds}`;

    // Display the total song duration in MM:SS format
    if (duration) {
        let durationMinutes = Math.floor(duration / 60);
        let durationSeconds = Math.floor(duration % 60);
        if (durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
        document.getElementById('duration').innerText = `${durationMinutes}:${durationSeconds}`;
    }
}

// Allow users to click on the progress bar to skip to that position
function setProgress(e) {
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    
    // Jump to the clicked position in the song
    audioPlayer.currentTime = (clickX / width) * duration;
}

// ===== EVENT LISTENERS =====
// Listen for user interactions like clicks and key presses

// Play/Pause button - toggle between playing and paused states
playBtn.addEventListener('click', function() {
    const isPlaying = document.querySelector('.player-card').classList.contains('playing');
    
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Previous and Next buttons
prevBtn.addEventListener('click', prevSong);
nextBtn.addEventListener('click', nextSong);

// Update the progress bar as the song plays
audioPlayer.addEventListener('timeupdate', updateProgress);

// Allow clicking on the progress bar to seek
progressContainer.addEventListener('click', setProgress);

// Automatically play the next song when the current one ends
audioPlayer.addEventListener('ended', nextSong);

// ===== BACKGROUND SLIDESHOW =====

// List of background images to cycle through
const backgroundImages = ['bg1', 'bg2', 'bg3'];

let bgIndex = 0;

// Change to the next background image
function changeBackground() {
    document.body.style.backgroundImage = `url('images/${backgroundImages[bgIndex]}')`;
    
    bgIndex++;
    
    // Loop back to the start if we reach the end
    if (bgIndex >= backgroundImages.length) {
        bgIndex = 0;
    }
}

// ===== INTRO SCREEN =====

const introScreen = document.getElementById('intro-screen');
const startAppBtn = document.getElementById('start-app-btn');

// Hide the welcome screen when the user clicks "Start App"
startAppBtn.addEventListener('click', function() {
    introScreen.classList.add('hide-intro');
    
    // Uncomment the line below to auto-play music when the app starts
    // playSong();
});

// ===== PLAYLIST SIDEBAR =====

const playlistPanel = document.getElementById('playlist-panel');
const playlistBtn = document.getElementById('playlist-btn');
const closePlaylistBtn = document.getElementById('close-playlist');
const songListElement = document.getElementById('song-list');

// Open the playlist sidebar when the user clicks the playlist button
playlistBtn.addEventListener('click', () => {
    playlistPanel.classList.add('show');
});

// Close the playlist sidebar when the user clicks the close button
closePlaylistBtn.addEventListener('click', () => {
    playlistPanel.classList.remove('show');
});

// Generate and display the playlist
function renderPlaylist() {
    // Clear the existing list
    songListElement.innerHTML = '';

    // Add each song to the playlist
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.innerText = song;
        
        // Highlight the currently playing song
        if (index === songIndex) {
            li.classList.add('active-song');
        }

        // Play the song when clicked
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(song);
            playSong();
            renderPlaylist();
        });

        songListElement.appendChild(li);
    });
}

// Generate the playlist when the page loads
renderPlaylist();

// ===== VOLUME CONTROL =====

const volumeSlider = document.getElementById('volume-slider');

// Initialize the volume on page load
audioPlayer.volume = volumeSlider.value;

// Update the volume when the slider is moved
volumeSlider.addEventListener('input', (e) => {
    audioPlayer.volume = e.target.value;
});

// ===== KEYBOARD SHORTCUTS =====

document.body.onkeyup = function(e) {
    // Spacebar to play/pause
    if (e.keyCode == 32) {
        const isPlaying = document.querySelector('.player-card').classList.contains('playing');
        if (isPlaying) { pauseSong(); } else { playSong(); }
    }
    // Right arrow to skip to next song
    if (e.keyCode == 39) { nextSong(); }
    // Left arrow to go to previous song
    if (e.keyCode == 37) { prevSong(); }
}