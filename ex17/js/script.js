const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const registerForm = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm-password");
const submitStatus = document.getElementById("submit-status");

const feedbackMap = {
  fullname: document.getElementById("fullname-feedback"),
  email: document.getElementById("email-feedback"),
  password: document.getElementById("password-feedback"),
  "confirm-password": document.getElementById("confirm-feedback")
};

const touchedFields = new Set();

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

const validatePassword = () => {
  const value = passwordInput.value;
  if (value.length < 6) {
    setFieldState(passwordInput, false, "Mật khẩu phải có ít nhất 6 ký tự");
    return false;
  }
  setFieldState(passwordInput, true, "");
  return true;
};

const validateConfirmPassword = () => {
  const value = confirmInput.value;
  if (!value) {
    setFieldState(confirmInput, false, "Vui lòng xác nhận mật khẩu");
    return false;
  }
  if (value !== passwordInput.value) {
    setFieldState(confirmInput, false, "Mật khẩu xác nhận không khớp");
    return false;
  }
  setFieldState(confirmInput, true, "");
  return true;
};

const validators = {
  fullname: validateFullname,
  email: validateEmail,
  password: validatePassword,
  "confirm-password": validateConfirmPassword
};

[fullnameInput, emailInput, passwordInput, confirmInput].forEach((input) => {
  input.addEventListener("input", () => {
    touchedFields.add(input.id);
    submitStatus.hidden = true;
    validators[input.id]();

    if (input.id === "password" && touchedFields.has("confirm-password")) {
      validateConfirmPassword();
    }
  });
});

registerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  ["fullname", "email", "password", "confirm-password"].forEach((id) => touchedFields.add(id));

  const results = [
    validateFullname(),
    validateEmail(),
    validatePassword(),
    validateConfirmPassword()
  ];

  if (results.every(Boolean)) {
    submitStatus.textContent = "✓ Đăng ký tài khoản thành công! Dữ liệu hợp lệ.";
    submitStatus.hidden = false;
  } else {
    submitStatus.hidden = true;
    const firstInvalid = registerForm.querySelector("input.loi");
    if (firstInvalid) {
      firstInvalid.focus();
    }
  }
});
