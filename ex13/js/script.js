const clockPanel = document.getElementById("clock-panel");
const hourTensImg = document.getElementById("hour-tens");
const hourOnesImg = document.getElementById("hour-ones");
const minuteTensImg = document.getElementById("minute-tens");
const minuteOnesImg = document.getElementById("minute-ones");
const secondTensImg = document.getElementById("second-tens");
const secondOnesImg = document.getElementById("second-ones");
const accessibleTime = document.getElementById("accessible-time");
const greetingMessage = document.getElementById("greeting-message");

const getDigitImagePath = (digit) => `images/0${digit}.gif`;

const splitNumberToDigitPaths = (value) => {
  const tens = Math.floor(value / 10);
  const ones = value % 10;
  return [getDigitImagePath(tens), getDigitImagePath(ones)];
};

const updateDigitPair = (tensElement, onesElement, value) => {
  const [tensSrc, onesSrc] = splitNumberToDigitPaths(value);
  if (tensElement.getAttribute("src") !== tensSrc) {
    tensElement.setAttribute("src", tensSrc);
  }
  if (onesElement.getAttribute("src") !== onesSrc) {
    onesElement.setAttribute("src", onesSrc);
  }
};

const getGreetingByHour = (hour) => {
  if (hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
};

const formatTwoDigits = (value) => String(value).padStart(2, "0");

const updateClock = () => {
  const now = new Date();
  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  updateDigitPair(hourTensImg, hourOnesImg, hours);
  updateDigitPair(minuteTensImg, minuteOnesImg, minutes);
  updateDigitPair(secondTensImg, secondOnesImg, seconds);

  const formattedTime = `${formatTwoDigits(hours)}:${formatTwoDigits(minutes)}:${formatTwoDigits(seconds)}`;
  accessibleTime.setAttribute("datetime", formattedTime);
  accessibleTime.textContent = `Thời gian hiện tại: ${formattedTime}`;
  clockPanel.setAttribute("aria-label", `Đồng hồ thời gian thực: ${formattedTime}`);

  const nextGreeting = getGreetingByHour(hours);
  if (greetingMessage.textContent !== nextGreeting) {
    greetingMessage.textContent = nextGreeting;
  }
};

updateClock();
setInterval(updateClock, 1000);

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    updateClock();
  }
});
