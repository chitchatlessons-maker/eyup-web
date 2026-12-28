// Botó gran d'escoltar i pausar de la pàgina d'àudios. La política de seguretat de la web no permet scripts inserits a la pàgina.
const stories = [...document.querySelectorAll('[data-story]')];

for (const story of stories) {
  const audio = story.querySelector('audio');
  const button = story.querySelector('[data-play]');
  const label = button.querySelector('span');
  const error = story.querySelector('[data-error]');
  const playText = label.textContent;
  const showError = () => { error.textContent = error.dataset.error; };

  button.hidden = false;
  button.addEventListener('click', () => {
    if (!audio.paused) return audio.pause();
    if (audio.error) audio.load();
    audio.play().catch((e) => { if (e.name !== 'AbortError') showError(); });
  });

  audio.addEventListener('play', () => {
    error.textContent = '';
    label.textContent = button.dataset.pause;
    story.classList.add('playing');
    for (const other of stories) if (other !== story) other.querySelector('audio').pause();
  });
  for (const type of ['pause', 'ended', 'error']) {
    audio.addEventListener(type, () => {
      label.textContent = playText;
      story.classList.remove('playing');
    });
  }
}
