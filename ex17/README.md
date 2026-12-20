# Bài 17 — Kiểm tra biểu mẫu bằng JavaScript (Form Validation)

Bài thực hành Chương 2 (JavaScript) thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Giao diện thẻ đăng ký `.the-dk` gồm 4 trường nhập: **Họ và tên**, **Email**, **Mật khẩu**, và **Xác nhận mật khẩu**.
- Kiểm tra dữ liệu trực tiếp phía client bằng **Regex** và JavaScript (`novalidate` trên `<form>`):
  - **Họ và tên**: Không được rỗng và có độ dài tối thiểu hợp lệ.
  - **Email**: Đúng định dạng email theo biểu thức chính quy.
  - **Mật khẩu**: Tối thiểu 6 ký tự.
  - **Xác nhận mật khẩu**: Phải trùng khớp với mật khẩu đã nhập.
- Hiển thị trạng thái trực quan bằng class `input.ok` / `.tb.ok` (`#16a34a`) và `input.loi` / `.tb.loi` (`#dc2626`, nền `#fef2f2`).
- Hỗ trợ WAI-ARIA (`aria-required`, `aria-describedby`, `aria-live="polite"`, `role="status"`), `autocomplete`, `inputmode` và `@media (prefers-reduced-motion: reduce)`.

## 2. Cấu trúc thư mục
```text
ex17/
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
npm run ex17
```

## 4. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 17 Đăng ký tài khoản" width="640" height="440">
