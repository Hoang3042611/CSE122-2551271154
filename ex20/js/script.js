const VALID_EFFECTS = new Set([
  "gray", "xray", "invert", "fliph", "flipv", "glow", "shadow",
  "bold-shadow", "drop-shadow", "blur", "wave", "mask", "alpha"
]);

const roseImage = document.getElementById("rose-image");
const toolbar = document.querySelector(".thanh-nut");
const effectStatus = document.getElementById("effect-status");

if (roseImage && toolbar && effectStatus) {
  const filterButtons = toolbar.querySelectorAll(".filter-btn");

  const applyEffect = (selectedButton) => {
    const effectName = selectedButton.dataset.effect;
    if (!effectName || !VALID_EFFECTS.has(effectName)) {
      return;
    }

    roseImage.className = `effect-${effectName}`;

    filterButtons.forEach((button) => {
      const isSelected = button === selectedButton;
      button.classList.toggle("active", isSelected);
      button.setAttribute("aria-pressed", String(isSelected));
    });

    effectStatus.textContent = `Đang áp dụng hiệu ứng: ${selectedButton.textContent}`;
  };

  toolbar.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".filter-btn");
    if (!clickedButton) {
      return;
    }
    applyEffect(clickedButton);
  });
}
