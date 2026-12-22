# Bài 20 — Hiệu ứng ảnh với CSS3 & SVG Filter

Bài thực hành CSS3 Filter & SVG thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Áp dụng trực tiếp **13 hiệu ứng** (`Gray`, `Xray`, `Invert`, `FlipH`, `FlipV`, `Glow`, `Shadow`, `Bold Shadow`, `DropShadow`, `Blur`, `Wave`, `Mask`, `Alpha`) cho ảnh `images/hoahong.gif` bằng **CSS3 Filter/Transform** và **SVG `<filter id="song">`**.
- Xác thực tên hiệu ứng hợp lệ qua `Set` trong `js/script.js`, cập nhật `aria-pressed` và thông báo trạng thái `aria-live="polite"`.
- Hỗ trợ `:focus-visible`, responsive và `@media (prefers-reduced-motion: reduce)`.

## 2. Cấu trúc thư mục
```text
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── hoahong.gif
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm start
# hoặc khi đã thêm script: npm run ex20
```

## 4. Tác giả
| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Email** | `phamhuyhoang407@gmail.com` |

## 5. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 20 Hiệu ứng ảnh CSS3 và SVG Filter" width="640" height="360">
