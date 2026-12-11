(() => {
  const player = document.querySelector('[data-alberto-slideshow]');
  if (!player) return;
  const photos = Array.from(document.querySelectorAll('.alberto-biography-images img')).map((img, index) => ({
    type: 'image', src: img.getAttribute('src'), title: `Registro da trajetória de Alberto Miná ${index + 1}`
  }));
  const items = photos;
  const stage = player.querySelector('[data-slideshow-stage]');
  const title = player.querySelector('[data-slideshow-title]');
  const count = player.querySelector('[data-slideshow-count]');
  const play = player.querySelector('[data-slideshow-play]');
  let index = 0;
  let playing = false;
  let timer;
  const stopTimer = () => { window.clearTimeout(timer); timer = undefined; };
  const setPlaying = (value) => {
    playing = value;
    play.textContent = playing ? 'Pausar apresentação' : 'Iniciar apresentação';
    play.setAttribute('aria-pressed', String(playing));
    if (!playing) stopTimer();
  };
  const render = () => {
    stopTimer();
    const previousVideo = stage.querySelector('video');
    if (previousVideo) previousVideo.pause();
    stage.replaceChildren();
    const item = items[index];
    const media = document.createElement(item.type === 'image' ? 'img' : 'video');
    if (item.type === 'image') media.alt = item.title;
    else { media.controls = true; media.playsInline = true; media.preload = 'metadata'; }
    media.addEventListener('error', () => {
      const message = document.createElement('p');
      message.className = 'alberto-slideshow-error';
      message.textContent = 'Não foi possível carregar esta mídia.';
      stage.replaceChildren(message);
      setPlaying(false);
    }, { once: true });
    media.src = item.src;
    stage.append(media);
    title.textContent = item.title;
    count.textContent = `${index + 1} / ${items.length}`;
    if (playing && item.type === 'image') timer = window.setTimeout(() => move(1), 5000);
    if (item.type === 'video') {
      media.addEventListener('ended', () => { if (playing) move(1); });
      if (playing) media.play().catch(() => setPlaying(false));
    }
  };
  const move = (direction) => { index = (index + direction + items.length) % items.length; render(); };
  player.querySelector('[data-slideshow-prev]').addEventListener('click', () => move(-1));
  player.querySelector('[data-slideshow-next]').addEventListener('click', () => move(1));
  play.addEventListener('click', () => { setPlaying(!playing); if (playing) render(); else stage.querySelector('video')?.pause(); });
  document.querySelector('#capsula-midias-toggle')?.addEventListener('click', (event) => {
    if (event.currentTarget.getAttribute('aria-expanded') === 'false') { setPlaying(false); stage.querySelector('video')?.pause(); }
  });
  render();
})();
