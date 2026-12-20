# Bài 18 — Bông điên điển – Món ngon mùa nước nổi

Bài thực hành CSS bố cục bài viết thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Bố cục bài viết `<article class="bai-viet">` theo phong cách tạp chí bằng **CSS Grid** (`.cot-bai` chia 2 cột nội dung và hình ảnh).
- Hiệu ứng chữ cái đầu đoạn phóng lớn (**drop-cap**) bằng `::first-letter` với màu nhấn `#e65100`.
- Khung hình minh hoạ `.khung-hinh` hiển thị `images/Diendien.jpg` với kích thước tường minh `width="180" height="133"`.
- Hộp phụ `.hop-phu` nền `#f4fbf4`, viền `#2e7d32` liệt kê **Hương vị miền Nam** chia **2 cột** bằng CSS `columns: 2` (tự chuyển về 1 cột trên màn hình nhỏ `<= 640px`).
- Tách biến màu và font chữ trong `:root`, sử dụng thẻ ngữ nghĩa (`main`, `article`, `header`, `figure`, `aside`) và thuộc tính `aria-labelledby`.

## 2. Cấu trúc thư mục
```text
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Diendien.jpg
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm run ex18
```

## 4. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 18 Bông điên điển" width="640" height="420">
