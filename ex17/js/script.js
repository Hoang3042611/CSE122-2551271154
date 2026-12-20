const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const registerForm = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");

const feedbackMap = {
  fullname: document.getElementById("fullname-feedback"),
  email: document.getElementById("email-feedback")
};

const setFieldState = (input, isValid, message) => {
  const feedback = feedbackMap[input.id];
  input.classList.toggle("ok", isValid);
  input.classList.toggle("loi", !isValid);
  input.setAttribute("aria-invalid", String(!isValid));

  if (feedback) {
    feedback.className = isValid ? "tb ok" : "tb loi";
    feedback.textContent = isValid ? "✓ Hợp lệ" : `✗ ${message}`;
  }
};

const validateFullname = () => {
  const value = fullnameInput.value.trim();
  if (!value) {
    setFieldState(fullnameInput, false, "Họ và tên không được để trống");
    return false;
  }
  if (value.length < 2) {
    setFieldState(fullnameInput, false, "Họ và tên phải có ít nhất 2 ký tự");
    return false;
  }
  setFieldState(fullnameInput, true, "");
  return true;
};

const validateEmail = () => {
  const value = emailInput.value.trim();
  if (!value) {
    setFieldState(emailInput, false, "Email không được để trống");
    return false;
  }
  if (!value.includes("@") || value.endsWith("@") || !value.split("@")[1].includes(".")) {
    setFieldState(emailInput, false, "Email không hợp lệ (thiếu tên miền)");
    return false;
  }
  if (!EMAIL_PATTERN.test(value)) {
    setFieldState(emailInput, false, "Định dạng email không hợp lệ");
    return false;
  }
  setFieldState(emailInput, true, "");
  return true;
};

fullnameInput.addEventListener("input", validateFullname);
emailInput.addEventListener("input", validateEmail);

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  validateFullname();
  validateEmail();
});
