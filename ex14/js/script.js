const WONDERS_DATA = [
  {
    id: 1,
    title: "1. Vịnh Hạ Long",
    region: "Quảng Ninh",
    image: "images/01-ha-long-bay.jpg",
    alt: "Khung cảnh bờ biển và đảo đá vôi tại Vịnh Hạ Long",
    summary: "Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.",
    detail: "Vịnh Hạ Long nhiều lần được UNESCO công nhận là Di sản thiên nhiên thế giới nhờ hệ thống đảo đá vôi và hang động kỳ thú trên mặt biển xanh ngọc."
  },
  {
    id: 2,
    title: "2. Hang Sơn Đoòng",
    region: "Quảng Bình",
    image: "images/02-son-doong-cave.jpg",
    alt: "Hố sụt ngập ánh sáng và thảm thực vật bên trong Hang Sơn Đoòng",
    summary: "Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.",
    detail: "Nằm trong quần thể Vườn quốc gia Phong Nha – Kẻ Bàng, Sơn Đoòng sở hữu hệ sinh thái rừng nguyên sinh và sông ngầm độc đáo ngay trong lòng hang."
  },
  {
    id: 3,
    title: "3. Thác Bản Giốc",
    region: "Cao Bằng",
    image: "images/03-ban-gioc-waterfall.jpg",
    alt: "Dòng thác nhiều tầng hùng vĩ tại Thác Bản Giốc, Cao Bằng",
    summary: "Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.",
    detail: "Thác Bản Giốc đổ xuống qua nhiều tầng đá vôi giữa núi rừng biên cương Đông Bắc, tạo nên khung cảnh sơn thủy hữu tình."
  },
  {
    id: 4,
    title: "4. Fansipan",
    region: "Lào Cai",
    image: "images/04-fansipan.jpg",
    alt: "Biển mây nhìn từ đỉnh núi cao Fansipan, Lào Cai",
    summary: "“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.",
    detail: "Đỉnh cao nhất dãy Hoàng Liên Sơn nổi bật với biển mây bồng bềnh và thảm thực vật ôn đới phong phú."
  },
  {
    id: 5,
    title: "5. Đồng bằng sông Cửu Long",
    region: "Miền Tây Nam Bộ",
    image: "images/05-mekong-delta.jpg",
    alt: "Thuyền ghe trao đổi nông sản trên chợ nổi Đồng bằng sông Cửu Long",
    summary: "Vựa lúa, miệt vườn sông nước trù phú miền Nam.",
    detail: "Mạng lưới sông ngòi chằng chịt bồi đắp phù sa màu mỡ, gắn liền với văn hóa chợ nổi và miệt vườn cây trái quanh năm."
  },
  {
    id: 6,
    title: "6. Động Phong Nha",
    region: "Quảng Bình",
    image: "images/06-phong-nha-cave.jpg",
    alt: "Nhũ đá lung linh bên trong Động Phong Nha",
    summary: "Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.",
    detail: "Động Phong Nha nổi tiếng với dòng sông ngầm dài cùng hệ thống thạch nhũ muôn hình vạn trạng được kiến tạo qua hàng triệu năm."
  }
];

const wondersGrid = document.querySelector(".wonders-grid");
const wonderModal = document.getElementById("wonder-modal");
const modalImage = document.getElementById("modal-image");
const modalRegion = document.getElementById("modal-region");
const modalHeading = document.getElementById("modal-heading");
const modalDescription = document.getElementById("modal-description");
const modalCloseBtn = document.getElementById("modal-close-btn");
const selectionStatus = document.getElementById("selection-status");

let lastFocusedCard = null;

const syncCardsWithDataset = () => {
  const existingCards = wondersGrid.querySelectorAll(".wonder-card");
  existingCards.forEach((card, index) => {
    const item = WONDERS_DATA[index];
    if (item) {
      card.dataset.wonderId = String(item.id);
      card.dataset.region = item.region;
    }
  });
};

const openWonderModal = (card, index) => {
  const item = WONDERS_DATA[index];
  if (!item) {
    return;
  }

  lastFocusedCard = card;
  modalImage.src = item.image;
  modalImage.alt = item.alt;
  modalRegion.textContent = `Khu vực: ${item.region}`;
  modalHeading.textContent = item.title;
  modalDescription.textContent = `${item.summary} ${item.detail}`;
  selectionStatus.textContent = `Đang xem chi tiết ${item.title}`;

  if (typeof wonderModal.showModal === "function" && !wonderModal.open) {
    wonderModal.showModal();
  }
};

const closeWonderModal = () => {
  if (wonderModal.open) {
    wonderModal.close();
  }
};

syncCardsWithDataset();

wondersGrid.querySelectorAll(".wonder-card").forEach((card, index) => {
  card.addEventListener("click", () => {
    openWonderModal(card, index);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openWonderModal(card, index);
    }
  });
});

modalCloseBtn.addEventListener("click", closeWonderModal);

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
