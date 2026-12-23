const links = document.querySelectorAll('aside a');
function highlight() {
  for (const link of links) {
    const selected = link.hash === (location.hash || '#dashboard');
    link.classList.toggle('active', selected);
    if (selected) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('hashchange', highlight);
highlight();

document.querySelector('#export').addEventListener('click', () => {
  const records = ['Chỉ số,Giá trị'];
  for (const card of document.querySelectorAll('article')) {
    records.push(
      card.querySelector('h2').firstChild.textContent.trim() +
        ',' +
        card.querySelector('strong').textContent,
    );
  }
  for (const row of document.querySelectorAll('#chapters li')) {
    records.push(row.firstChild.textContent.trim() + ',' + row.querySelector('span').textContent);
  }
  const file = new Blob(['\uFEFF' + records.join('\r\n')], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'bao-cao.csv';
  link.click();
  document.querySelector('#export-status').textContent = 'Đã tạo tệp bao-cao.csv.';
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
