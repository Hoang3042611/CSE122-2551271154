# Bài 19 — Mũi Né – Huyền bí và quyến rũ

Bài thực hành CSS bố cục giới thiệu địa danh thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Bố cục `<article class="dia-danh">` chia 2 cột bằng **CSS Grid** (`300px 1fr`), tự động chuyển về 1 cột trên màn hình nhỏ (`<= 720px`).
- Ảnh minh hoạ đồi cát `images/muine.jpg` đặt trong `<figure class="anh-dia-danh">` với kích thước tường minh `width="500" height="325"` và hiệu ứng đổ bóng.
- Tiêu đề `<h1>` có hiệu ứng `text-shadow` hai lớp tạo chiều sâu nổi bật.
- Khung nội dung `.khung-noi-dung` nền `#fffaf0`, viền nét đứt `2px dashed #e07b00`, căn đều đoạn văn (`text-align: justify`) và làm nổi bật từ khóa `.tu-khoa` (`#c62828`).
- Tách biến CSS trong `:root`, dùng thẻ HTML ngữ nghĩa (`main`, `article`, `figure`, `section`) và `aria-labelledby`.

## 2. Cấu trúc thư mục
```text
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── muine.jpg
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm run ex19
```

## 4. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 19 Mũi Né" width="640" height="360">
