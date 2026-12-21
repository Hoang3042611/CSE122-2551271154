const themeSwitch = document.getElementById("theme-switch");
const themeStatus = document.getElementById("theme-status");

if (themeSwitch && themeStatus) {
  const syncThemeState = () => {
    const isDarkMode = document.body.classList.contains("toi");
    themeSwitch.setAttribute("aria-checked", String(isDarkMode));
    themeStatus.textContent = isDarkMode
      ? "Đây là giao diện ở chế độ TỐI (đang bật)."
      : "Đây là giao diện ở chế độ SÁNG (đang bật).";
  };

  themeSwitch.addEventListener("click", () => {
    document.body.classList.toggle("toi");
    syncThemeState();
  });

  syncThemeState();
}
