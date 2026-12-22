# Bài 22 — Chế độ Sáng / Tối (CSS Variables + JS)

Bài thực hành CSS Variables & JavaScript thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Khai báo bảng màu hoàn chỉnh bằng **CSS Variables** (`--nen`, `--chu`, `--the`, `--vien`, `--nhan`) trong `:root` và ghi đè bằng `body.toi`.
- Nút gạt `.cong-gat` (`role="switch"`, `aria-checked`) bật/tắt class `.toi` trên `<body>` và đồng bộ trạng thái `aria-live="polite"`.
- Hỗ trợ chuyển màu mượt, `:focus-visible`, responsive và `@media (prefers-reduced-motion: reduce)`.

## 2. Cấu trúc thư mục
```text
ex22/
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
npm start
# hoặc khi đã thêm script: npm run ex22
```

## 4. Tác giả
| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Email** | `phamhuyhoang407@gmail.com` |

## 5. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 22 Chế độ Sáng Tối" width="640" height="360">
