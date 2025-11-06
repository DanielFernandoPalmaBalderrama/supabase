// Inicializar Lucide después de que el DOM esté listo
document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const audio = document.getElementById("audioPlayer");
  const playBtn = document.getElementById("playBtn");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const title = document.getElementById("songTitle");
  const progress = document.getElementById("progress");

  const songsData = [
    {
      name: "From",
      audioUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/from.mp3",
      coverUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/covers/cancion1.jpg"
    },
    {
      name: "Reloj",
      audioUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/reloj.mp3",
      coverUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/covers/cancion2.jpg"
    },
    {
      name: "Rock",
      audioUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/rock.mp3",
      coverUrl: "https://sczqbojfzcuxwhsqobls.supabase.co/storage/v1/object/public/musica/covers/cancion3.jpg"
    }
  ];

  let currentIndex = 0;
  let isPlaying = false;

  function playSong(index) {
    currentIndex = index;
    audio.src = songsData[currentIndex].audioUrl;
    audio.play();
    title.textContent = songsData[currentIndex].name;
    isPlaying = true;
    updatePlayButton();
  }

  function updatePlayButton() {
    playBtn.setAttribute("data-lucide", isPlaying ? "pause" : "play");
    lucide.createIcons();
  }

  playBtn.addEventListener("click", () => {
    if (!audio.src) return;
    if (audio.paused) {
      audio.play();
      isPlaying = true;
    } else {
      audio.pause();
      isPlaying = false;
    }
    updatePlayButton();
  });

  nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % songsData.length;
    playSong(currentIndex);
  });

  prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + songsData.length) % songsData.length;
    playSong(currentIndex);
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = percent + "%";
  });

  document.querySelector(".progress-container").addEventListener("click", (e) => {
    const width = e.currentTarget.clientWidth;
    const clickX = e.offsetX;
    audio.currentTime = (clickX / width) * audio.duration;
  });

  function loadInicioWithCovers() {
    const container = document.getElementById("inicioPlaylist");
    container.innerHTML = "";
    songsData.forEach((song, index) => {
      const div = document.createElement("div");
      div.className = "song-card";
      div.style.cursor = "pointer";
      div.innerHTML = `<img src="${song.coverUrl}" alt="cover"><p>${song.name}</p>`;
      div.onclick = () => playSong(index);
      container.appendChild(div);
    });
  }

  loadInicioWithCovers();
});
