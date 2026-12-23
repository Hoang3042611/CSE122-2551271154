const info = document.querySelector('#info');
const place = document.querySelector('#place');
const book = document.querySelector('#book');

document.querySelector('#detail').addEventListener('show.bs.modal', (event) => {
  if (!event.relatedTarget?.dataset.place) return;
  const { place: name, info: description } = event.relatedTarget.dataset;
  place.textContent = name;
  info.textContent = description;
  book.disabled = false;
});

book.addEventListener('click', () => {
  info.textContent =
    'Bạn đã chọn ' + place.textContent + '. Đây là bản minh họa, chưa có đặt chỗ thực tế.';
  book.disabled = true;
});

const menu = document.querySelector('#menu');
function syncMenu() {
  for (const link of menu.querySelectorAll('a')) {
    const current = link.hash === (location.hash || '#home');
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) bootstrap.Collapse.getInstance(menu)?.hide();
});
window.addEventListener('hashchange', syncMenu);
syncMenu();
