let player;
let playerReady = false;

function extractYtId(url) {
  const m = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|v\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  return m ? m[1] : null;
}

const volumeSlider = document.getElementById('volume-slider');
const volumeIcon = document.getElementById('volume-icon');

function onYouTubeIframeAPIReady() {
  const songId = extractYtId(defaultSong);
  player = new YT.Player('ytPlayer', {
    height: 0,
    width: 0,
    playerVars: { 
      autoplay: 1, 
      controls: 0, 
      mute: 1,
      showinfo: 0, 
      rel: 0, 
      loop: 1, 
      playlist: songId 
    },
    events: {
      onReady: () => {
        playerReady = true;
        if (songId) {
          player.loadVideoById(songId);
          player.setVolume(volumeSlider.value);
          const vol = volumeSlider.value;
          volumeSlider.style.background = `linear-gradient(to right, rgba(255,255,255,0.7) ${vol}%, rgba(255,255,255,0.1) ${vol}%)`;
        }
      },
      onStateChange: (e) => {
        if (e.data === YT.PlayerState.PLAYING) {
          player.unMute();
        }
      },
    },
  });
}

volumeSlider.addEventListener('input', () => {
  if (!player || !playerReady) return;
  const vol = volumeSlider.value;
  player.setVolume(vol);
  
  if (vol == 0) volumeIcon.textContent = '🔇';
  else if (vol < 50) volumeIcon.textContent = '🔉';
  else volumeIcon.textContent = '🔊';
  
  volumeSlider.style.background = `linear-gradient(to right, rgba(255,255,255,0.7) ${vol}%, rgba(255,255,255,0.1) ${vol}%)`;
});

const tag = document.createElement('script');
tag.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(tag);
