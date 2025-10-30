const pages = document.querySelectorAll('.page');

function showPage(id) {
  pages.forEach(p => p.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

// Halaman 1 → Halaman 2
document.getElementById('startBtn').addEventListener('click', () => {
  showPage('page2');
});

// Cek kode rahasia
document.getElementById('checkCode').addEventListener('click', () => {
  const input = document.getElementById('codeInput').value.trim();
  const message = document.getElementById('codeMessage');
  if (input === "30102025") {
    message.textContent = "Correct! 🎉 Moving to next page...";
    message.style.color = "#28a745";
    setTimeout(() => showPage('page3'), 1200);
  } else {
    message.textContent = "Wrong code! 😅 Try again!";
    message.style.color = "#ff3b2e";
  }
});

// Navigasi ikon (Page3 → Page4/Page5/Page6)
document.querySelectorAll('.icon').forEach(icon => {
  icon.addEventListener('click', () => {
    const target = icon.getAttribute('data-target');
    showPage(target);
  });
});

// Tombol kembali
document.querySelectorAll('.back-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const backTarget = btn.dataset.back;
    showPage(backTarget);
  });
});

// ==== Cute Memories ====
// Tunggu sampai halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
  // Ambil elemen video
  const video = document.querySelector('.book-img');

  // Tambahkan event klik
  video.addEventListener('click', function() {
    if (video.paused) {
      video.play();   // kalau sedang pause → play
    } else {
      video.pause();  // kalau sedang play → pause
    }
  });
});
// ==== Music Player ====
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
let isPlaying = false;

playPauseBtn.addEventListener('click', () => {
  if (!isPlaying) {
    audioPlayer.play();
    playPauseBtn.textContent = '⏸';
    isPlaying = true;
  } else {
    audioPlayer.pause();
    playPauseBtn.textContent = '▶';
    isPlaying = false;
  }
});

audioPlayer.addEventListener('timeupdate', () => {
  const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
  progressBar.value = progress || 0;
});

progressBar.addEventListener('input', () => {
  const newTime = (progressBar.value / 100) * audioPlayer.duration;
  audioPlayer.currentTime = newTime;
});


// ==== Balloon Game ====
const letters = ['S', 'A', 'R', 'T', 'I'];
let collected = [];
const gameArea = document.getElementById('gameArea');
const collectedText = document.getElementById('collected');
const result = document.getElementById('result');

function spawnBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  const isTarget = Math.random() < 0.6;
  const letter = isTarget
    ? letters[Math.floor(Math.random() * letters.length)]
    : String.fromCharCode(65 + Math.floor(Math.random() * 26));
  balloon.textContent = letter;
  balloon.style.left = Math.random() * (gameArea.offsetWidth - 50) + 'px';
  
  balloon.addEventListener('click', () => {
    balloon.remove();
    if (letters.includes(letter) && !collected.includes(letter)) {
      collected.push(letter);
      collectedText.textContent = 'Letters collected: ' + collected.join(' ');
      if (collected.length === letters.length) showResult();
    }
  });

  gameArea.appendChild(balloon);
  setTimeout(() => balloon.remove(), 6000);
}

function showResult() {
  result.textContent = '🎉 Selamat Ulang Tahun, Sarti! 🎉';
  result.classList.remove('hidden');
  for (let i = 0; i < 50; i++) createConfetti();
}

function createConfetti() {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
  confetti.style.left = Math.random() * window.innerWidth + 'px';
  confetti.style.top = '-10px';
  confetti.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
  document.body.appendChild(confetti);
  setTimeout(() => confetti.remove(), 3000);
}

setInterval(spawnBalloon, 1000);
