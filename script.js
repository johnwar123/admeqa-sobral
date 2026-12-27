const playBtn = document.getElementById('radioPlay');
const stopBtn = document.getElementById('radioStop');
const statusEl = document.getElementById('radioStatus');
const nowPlayingEl = document.getElementById('radioNowPlaying');
const volumeInput = document.getElementById('radioVolume');

// TROQUE esta URL pelo link do seu stream de rádio (Icecast / Shoutcast / etc.)
const STREAM_URL = 'https://icecast.streamguys1.com/us2.mp3';

let audio = null;

function initAudio() {
  if (!audio) {
    audio = new Audio(STREAM_URL);
    audio.volume = parseFloat(volumeInput.value);
    audio.addEventListener('playing', () => {
      statusEl.textContent = 'AO VIVO';
      statusEl.className = 'status online';
      nowPlayingEl.textContent = 'Tocando...';
      playBtn.disabled = true;
      stopBtn.disabled = false;
    });
    audio.addEventListener('pause', () => {
      statusEl.textContent = 'Desligado';
      statusEl.className = 'status offline';
      nowPlayingEl.textContent = 'Parado';
      playBtn.disabled = false;
      stopBtn.disabled = true;
    });
    audio.addEventListener('error', (e) => {
      console.error('Erro de áudio:', e);
      statusEl.textContent = 'Erro no stream';
      statusEl.className = 'status offline';
      nowPlayingEl.textContent = 'Não foi possível carregar';
      playBtn.disabled = false;
      stopBtn.disabled = true;
    });
    audio.addEventListener('volumechange', () => {
      nowPlayingEl.textContent = 'Volume: ' + Math.round(audio.volume * 100) + '%';
    });
  }
}

playBtn.addEventListener('click', () => {
  initAudio();
  audio.play().catch(err => {
    alert('Não foi possível iniciar o áudio. Tente clicar novamente.');
    console.error(err);
  });
});

stopBtn.addEventListener('click', () => {
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
});

volumeInput.addEventListener('input', () => {
  if (audio) {
    audio.volume = parseFloat(volumeInput.value);
  }
});

// Inicializa estado inicial
statusEl.textContent = 'Desligado';
statusEl.className = 'status offline';
nowPlayingEl.textContent = 'Pressionar Play';
