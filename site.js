{
  // Without this file, or with motion turned off, the page shows the stills.
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const still = document.querySelector('.isle img');

  // Safari plays this file without its clear ground, so it keeps the picture.
  if (!calm && !/^Apple/.test(navigator.vendor)) {
    const film = document.createElement('video');
    Object.assign(film, { muted: true, loop: true, playsInline: true, width: 750, height: 750, src: still.dataset.film });
    film.setAttribute('aria-label', still.alt);
    film.addEventListener('canplay', () => { still.replaceWith(film); arm(film); }, { once: true });
  }
  document.querySelectorAll('.clip video').forEach(arm);

  function arm(video) {
    const hold = video.parentElement.querySelector('.hold');
    let wanted = !calm;
    const show = () => {
      hold.classList.toggle('off', video.paused);
      hold.setAttribute('aria-label', video.paused ? hold.dataset.play : hold.dataset.pause);
    };
    hold.hidden = false;
    hold.addEventListener('click', () => {
      wanted = video.paused;
      if (wanted) video.play().catch(show); else video.pause();
    });
    video.addEventListener('play', show);
    video.addEventListener('pause', show);
    // A clip plays only while it is on the screen.
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted) video.play().catch(show); else video.pause();
    }, { threshold: .25 }).observe(video);
    show();
  }
}
