# Bài 16 — Ứng dụng Quản lý danh sách việc cần làm (To-do List)

Bài thực hành Chương 2 (JavaScript) thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Hiển thị danh sách công việc khởi tạo gồm 3 mục mẫu và tự động tính dòng thống kê **`Còn X việc chưa hoàn thành`** tại `.chan-trang`.
- **Thêm công việc mới** qua `<form class="thanh-nhap">` (bấm nút **Thêm** hoặc nhấn `Enter`), kiểm tra chống nhập chuỗi rỗng và tự xóa trắng ô nhập.
- **Đánh dấu hoàn thành** (`.done`) khi bấm vào dòng công việc hoặc nút `.o-kiem`: ô kiểm tô tím `#6d28d9`, tên việc `.ten-viec` gạch ngang `line-through` màu `#9ca3af`.
- **Xoá công việc** tức thì khi bấm nút `.nut-xoa` (`#fde2e2` / `#b91c1c`).
- Hỗ trợ bàn phím (`Tab`, `Enter`, `Space`, `Escape`), WAI-ARIA (`aria-live="polite"`, `aria-pressed`) và lưu trạng thái vào `localStorage`.

## 2. Cấu trúc thư mục
```text
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm run ex16
```

## 4. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 16 Danh sách việc cần làm" width="600" height="360">
