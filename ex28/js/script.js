const slider = document.querySelector('#scenes');
const toggle = document.querySelector('#pause');
const carousel = bootstrap.Carousel.getOrCreateInstance(slider, { pause: false });
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let paused = motion.matches;
motion.addEventListener('change', () => {
  if (motion.matches) {
    paused = true;
    updatePlayback();
  }
});
slider.addEventListener('focusin', () => {
  paused = true;
  updatePlayback();
});

function updatePlayback() {
  if (paused) carousel.pause();
  else carousel.cycle();
  toggle.textContent = paused ? 'Tiếp tục' : 'Tạm dừng';
}

toggle.addEventListener('click', () => {
  paused = !paused;
  updatePlayback();
});
slider.addEventListener('slid.bs.carousel', () => {
  if (paused) carousel.pause();
});
window.addEventListener('load', updatePlayback);
