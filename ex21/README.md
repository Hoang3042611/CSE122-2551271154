# Bài 21 — Bố cục cổng thông tin 4 vùng (CSS Grid Areas)

Bài thực hành CSS Grid Areas thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Thiết kế bố cục 4 vùng chuẩn (`banner`, `menu`, `main`, `qc`) bằng **`grid-template-areas`**, tự động chuyển về 1 cột trên màn hình `<= 768px`.
- Banner kết hợp ảnh nền `Nen_banner.jpg` và `LogoTT.gif`; cột quảng cáo hiển thị `Qcao01.gif`, `Qcao02.gif` với `width`/`height` tường minh và `decoding="async"`.
- Hỗ trợ `@media (prefers-color-scheme: dark)` đồng bộ màu nền/chữ/viền và `@media (prefers-reduced-motion: reduce)`.

## 2. Cấu trúc thư mục
```text
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── LogoTT.gif
    ├── Nen_banner.jpg
    ├── Qcao01.gif
    ├── Qcao02.gif
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm start
# hoặc khi đã thêm script: npm run ex21
```

## 4. Tác giả
| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Email** | `phamhuyhoang407@gmail.com` |

## 5. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 21 Cổng thông tin 4 vùng" width="640" height="360">
