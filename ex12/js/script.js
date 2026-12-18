const WEEKDAY_NAMES = [
  "Chủ nhật",
  "Thứ hai",
  "Thứ ba",
  "Thứ tư",
  "Thứ năm",
  "Thứ sáu",
  "Thứ bảy"
];

const calendarForm = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");

const displayYear = document.getElementById("display-year");
const displayMonth = document.getElementById("display-month");
const displayDay = document.getElementById("display-day");
const displayWeekday = document.getElementById("display-weekday");
const greetingText = document.getElementById("greeting-text");
const formError = document.getElementById("form-error");

const getGreetingByHour = (hour) => {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
};

const clearValidationState = () => {
  [dayInput, monthInput, yearInput].forEach((input) => {
    input.removeAttribute("aria-invalid");
  });
  formError.textContent = "";
  formError.hidden = true;
};

const showValidationError = (message, invalidInputs = []) => {
  invalidInputs.forEach((input) => {
    input.setAttribute("aria-invalid", "true");
  });
  formError.textContent = message;
  formError.hidden = false;
};

const validateAndCreateDate = () => {
  const rawDay = dayInput.value.trim();
  const rawMonth = monthInput.value.trim();
  const rawYear = yearInput.value.trim();

  const emptyInputs = [
    rawDay === "" ? dayInput : null,
    rawMonth === "" ? monthInput : null,
    rawYear === "" ? yearInput : null
  ].filter(Boolean);

  if (emptyInputs.length > 0) {
    showValidationError("Vui lòng nhập đầy đủ Ngày, Tháng và Năm.", emptyInputs);
    return null;
  }

  const day = Number(rawDay);
  const month = Number(rawMonth);
  const year = Number(rawYear);

  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    showValidationError("Năm phải là số nguyên từ 1 đến 9999.", [yearInput]);
    return null;
  }

  if (!Number.isInteger(month) || month < 1 || month > 12) {
    showValidationError("Tháng phải nằm trong khoảng từ 1 đến 12.", [monthInput]);
    return null;
  }

  if (!Number.isInteger(day) || day < 1 || day > 31) {
    showValidationError("Ngày phải nằm trong khoảng từ 1 đến 31.", [dayInput]);
    return null;
  }

  const selectedDate = new Date(year, month - 1, day);
  selectedDate.setFullYear(year);

  const isExactCalendarDate =
    selectedDate.getFullYear() === year &&
    selectedDate.getMonth() === month - 1 &&
    selectedDate.getDate() === day;

  if (!isExactCalendarDate) {
    showValidationError(
      `Ngày ${day}/${month}/${year} không tồn tại trong lịch.`,
      [dayInput, monthInput, yearInput]
    );
    return null;
  }

  return selectedDate;
};

const renderCalendar = (selectedDate) => {
  const yearNumber = selectedDate.getFullYear();
  const monthNumber = selectedDate.getMonth() + 1;
  const dayNumber = selectedDate.getDate();
  const weekdayIndex = selectedDate.getDay();
  const currentHour = new Date().getHours();

  displayYear.textContent = String(yearNumber);
  displayMonth.textContent = `Tháng ${monthNumber}`;
  displayDay.textContent = String(dayNumber);
  displayWeekday.textContent = WEEKDAY_NAMES[weekdayIndex];
  greetingText.textContent = getGreetingByHour(currentHour);
};

const updateCalendarFromInputs = () => {
  clearValidationState();
  const validDate = validateAndCreateDate();
  if (!validDate) {
    return;
  }
  renderCalendar(validDate);
};

calendarForm.addEventListener("submit", (event) => {
  event.preventDefault();
  updateCalendarFromInputs();
});

[dayInput, monthInput, yearInput].forEach((input) => {
  input.addEventListener("input", () => {
    if (!formError.hidden) {
      clearValidationState();
    }
  });
});

updateCalendarFromInputs();
