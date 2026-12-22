# Bài 23 — Thư viện ảnh hiệu ứng Hover

Bài thực hành CSS Grid & Transition thuộc học phần **Lập trình Web (CSE122)** — Khoa CNTT, Trường Đại học Thủy Lợi.

## 1. Giới thiệu & Chức năng
- Lưới `.luoi-anh` hiển thị **6 ảnh danh thắng Việt Nam** (3 cột → 2 cột → 1 cột responsive).
- Mỗi ô `<figure class="o-anh" tabindex="0">` hỗ trợ cả **hover** lẫn **focus bàn phím**: ảnh phóng to (`scale(1.12)`) và lớp phủ `<figcaption class="lop-phu">` hiện rõ.
- Khai báo đầy đủ `width`/`height`, `decoding="async"`, `@media (prefers-color-scheme: dark)` và `@media (prefers-reduced-motion: reduce)`.

## 2. Cấu trúc thư mục
```text
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg ... 6-phong-nha.jpg
    └── preview.svg
```

## 3. Cách chạy
Mở trực tiếp `index.html` trên trình duyệt hoặc chạy từ thư mục gốc:
```bash
npm start
# hoặc khi đã thêm script: npm run ex23
```

## 4. Tác giả
| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Email** | `phamhuyhoang407@gmail.com` |

## 5. Ảnh minh hoạ giao diện
<img src="images/preview.svg" alt="Giao diện Bài 23 Thư viện ảnh Hover" width="640" height="360">
