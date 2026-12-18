const wonderCards = document.querySelectorAll(".wonder-card");
const wonderModal = document.getElementById("wonder-modal");
const modalImage = document.getElementById("modal-image");
const modalRegion = document.getElementById("modal-region");
const modalHeading = document.getElementById("modal-heading");
const modalDescription = document.getElementById("modal-description");
const modalCloseBtn = document.getElementById("modal-close-btn");
const selectionStatus = document.getElementById("selection-status");

let lastFocusedCard = null;

const openWonderModal = (card) => {
  const imageElement = card.querySelector("img");
  const titleElement = card.querySelector(".wonder-title");
  const descElement = card.querySelector(".wonder-desc");
  const regionName = card.dataset.region || "Việt Nam";

  if (!imageElement || !titleElement || !descElement) {
    return;
  }

  lastFocusedCard = card;
  modalImage.src = imageElement.getAttribute("src") || "";
  modalImage.alt = imageElement.getAttribute("alt") || "";
  modalRegion.textContent = `Khu vực: ${regionName}`;
  modalHeading.textContent = titleElement.textContent;
  modalDescription.textContent = descElement.textContent;
  selectionStatus.textContent = `Đang xem chi tiết ${titleElement.textContent}`;

  if (typeof wonderModal.showModal === "function" && !wonderModal.open) {
    wonderModal.showModal();
  }
};

const closeWonderModal = () => {
  if (wonderModal.open) {
    wonderModal.close();
  }
};

wonderCards.forEach((card) => {
  card.addEventListener("click", () => {
    openWonderModal(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openWonderModal(card);
    }
  });
});

modalCloseBtn.addEventListener("click", () => {
  closeWonderModal();
});

wonderModal.addEventListener("click", (event) => {
  if (event.target === wonderModal) {
    closeWonderModal();
  }
});

wonderModal.addEventListener("close", () => {
  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
});
