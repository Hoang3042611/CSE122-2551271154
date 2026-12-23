const rows = [...document.querySelectorAll('tbody tr')];
const list = document.querySelector('.pagination');
const size = 5;
const pages = Math.ceil(rows.length / size);
document.querySelector('#count').textContent = 'Tổng: ' + rows.length;

function addButton(text, label, target, current = false) {
  const item = document.createElement('li');
  item.className = 'page-item' + (current ? ' active' : '');
  const button = document.createElement('button');
  button.className = 'page-link';
  button.textContent = text;
  button.setAttribute('aria-label', label);
  if (current) button.setAttribute('aria-current', 'page');
  button.disabled = target < 1 || target > pages;
  item.classList.toggle('disabled', button.disabled);
  button.addEventListener('click', () => {
    render(target);
    list.querySelector('[aria-current]').focus();
  });
  item.append(button);
  list.append(item);
}

function render(page) {
  rows.forEach((row, i) => {
    row.hidden = Math.floor(i / size) + 1 !== page;
  });
  list.replaceChildren();
  addButton('«', 'Trang trước', page - 1);
  const start = Math.max(1, Math.min(page - 1, pages - 2));
  for (let i = start; i <= Math.min(start + 2, pages); i++) {
    addButton(i, 'Trang ' + i, i, i === page);
  }
  addButton('»', 'Trang sau', page + 1);
  document.querySelector('#page-status').textContent = 'Trang ' + page + ' trên ' + pages;
}
render(1);
