const form = document.querySelector('#signup');
const result = document.querySelector('#result');
const messages = {
  name: 'Nhập ít nhất 2 ký tự cho họ tên.',
  student: 'Mã sinh viên gồm 8 đến 10 chữ số.',
  email: 'Email cần đúng định dạng, ví dụ an@tlu.edu.vn.',
  phone: 'Số điện thoại gồm 10 chữ số và bắt đầu bằng 0.',
  group: 'Hãy chọn lớp của bạn.',
  agree: 'Bạn cần xác nhận cam kết.',
};

function validate(field) {
  const hint = document.getElementById(field.id + '-error');
  if (!hint) return field.validity.valid;
  const value = field.value.trim();
  const empty = field.type !== 'checkbox' && !value;
  const invalid = empty || !field.validity.valid || (field.id === 'name' && value.length < 2);
  const error = empty && field.id !== 'group' ? 'Không được để trống.' : messages[field.id];
  hint.textContent = invalid ? error : '';
  field.classList.toggle('is-invalid', invalid);
  if (invalid) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
  return !invalid;
}

// Chỉ thay phản hồi mặc định khi JavaScript đã sẵn sàng.
form.noValidate = true;
form.addEventListener('submit', (event) => {
  event.preventDefault();
  result.textContent = '';
  const bad = [...form.querySelectorAll('[required]')].filter((field) => !validate(field));
  if (bad.length) return bad[0].focus();
  result.textContent = 'Thông tin hợp lệ. Đây là bản minh họa, dữ liệu chưa được gửi.';
});
form.addEventListener('input', ({ target }) => {
  result.textContent = '';
  if (target.hasAttribute('aria-invalid')) validate(target);
});
form.addEventListener('reset', () => {
  result.textContent = '';
  for (const field of form.querySelectorAll('[aria-invalid]')) {
    field.removeAttribute('aria-invalid');
    field.classList.remove('is-invalid');
  }
  for (const hint of form.querySelectorAll('.invalid-feedback')) hint.textContent = '';
});
