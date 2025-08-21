const songs = [
  {
    title: "Lost in the City Lights",
    author: "Cosmo Sheldrake",
    src: "assets/media/lost-in-city-lights-145038.mp3",
    img: "assets/media/cover-1.png",
  },
  {
    title: "Forest Lullaby",
    author: "Artist",
    src: "assets/media/forest-lullaby-110624.mp3",
    img: "assets/media/cover-2.png",
  },
];

let currentSongIndex = 0;
let isPlaying = false;
const audio = new Audio(songs[currentSongIndex].src);

window.addEventListener("load", () => {
  document.getElementById("play-btn").addEventListener("click", playPause);
  document.getElementById("next-btn").addEventListener("click", nextSong);
  document.getElementById("prev-btn").addEventListener("click", prevSong);
  document
    .getElementById("progress-bar")
    .addEventListener("input", function () {
      audio.currentTime = (this.value / 100) * audio.duration;
    });

  // audio.addEventListener("timeupdate", updateProgressBar);

  // Initial load
  loadSong(currentSongIndex);
});

function playPause() {
  // Add pause button implementation
  if (!isPlaying) {
    audio.play();
    isPlaying = true;
  } else {
    audio.pause();
    isPlaying = false;
  }
}

function nextSong() {
  // Add next button implementation
  if (currentSongIndex + 1 === songs.length) {
    currentSongIndex = 0;
  } else {
    currentSongIndex = currentSongIndex + 1;
  }
  if (isPlaying) {
    playPause();
  }
  loadSong(currentSongIndex);
  playPause();
}

function prevSong() {
  // Add previous button implementation
  if (currentSongIndex - 1 === -1) {
    currentSongIndex = songs.length - 1;
  } else {
    currentSongIndex = currentSongIndex - 1;
  }
  if (isPlaying) {
    playPause();
  }
  loadSong(currentSongIndex);
  playPause();
}

function loadSong(index) {
  // Add load song implementation
  audio.removeEventListener("timeupdate", updateProgressBar);
  audio.src = songs[index].src;
  document
    .getElementById("player-img")
    .setAttribute("src", `${songs[index].img}`);
  document.getElementById("title").innerText = songs[index].title;
  document.getElementById("author").innerText = songs[index].author;
  audio.addEventListener("loadedmetadata", () => {
    document.getElementById("time-end").innerText = setTime(audio.duration);
    document.getElementById("time-start").innerText = setTime(
      audio.currentTime
    );
    audio.addEventListener("timeupdate", updateProgressBar);
  });
}

function updateProgressBar() {
  // Handle when progress bar is updated
  document.getElementById("progress-bar").value = Math.round(
    (audio.currentTime / audio.duration) * 100
  );
  document.getElementById("time-start").innerText = setTime(audio.currentTime);
}

function setTime(seconds) {
  return new Date(seconds * 1000).toISOString().substring(14, 19);
}
