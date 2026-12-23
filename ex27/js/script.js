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

const questions = [...document.querySelectorAll('.accordion-button')];
questions.forEach((button, index) => {
  button.addEventListener('keydown', (event) => {
    const last = questions.length - 1;
    const targets = {
      Home: 0,
      End: last,
      ArrowDown: (index + 1) % questions.length,
      ArrowUp: (index + last) % questions.length,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    questions[targets[event.key]].focus();
  });
});
