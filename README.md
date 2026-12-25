# CSE122 — Bài Tập Thực Hành Lập Trình Web

Kho lưu trữ toàn bộ bài tập thực hành học phần **Lập trình Web (`CSE122`)** — Khoa Công nghệ Thông tin, Trường Đại học Thủy Lợi (CSE.TLU).

> **Lưu ý cấu trúc kho bài tập:** Đây là `README.md` chung cho toàn bộ monorepo `CSE122-2551271154` (mỗi bài là một thư mục độc lập `exNN/`). Khi hệ thống chấm điểm tách riêng từng thư mục `exNN/`, vui lòng xem tệp `exNN/README.md` và ảnh demo `exNN/images/preview.svg` đi kèm bên trong chính thư mục bài đó.

---

## 1. Tác giả

| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Email** | `phamhuyhoang407@gmail.com` |

---

## 2. Công nghệ & Quy chuẩn kỹ thuật

- **HTML5 ngữ nghĩa & Trợ năng**: Semantic Elements (`header`, `nav`, `main`, `article`, `section`, `aside`, `figure`, `footer`), WAI-ARIA (`aria-live`, `aria-pressed`, `aria-invalid`, `aria-describedby`), khai báo rõ `width`/`height` cho ảnh.
- **CSS3 hiện đại**: Khai báo biến màu trong `:root`, bố cục **Flexbox & CSS Grid**, Responsive (`@media`), hỗ trợ `@media (prefers-reduced-motion: reduce)` và `:focus-visible`.
- **JavaScript (ES6+)**: Tách riêng trong `js/script.js` nạp với `defer`, dùng `const`/`let`, Arrow Functions, `addEventListener`, kiểm tra dữ liệu chặt chẽ, không dùng `eval`.

---

## 3. Cấu trúc chuẩn mỗi bài thực hành

```text
CSE122-2551271154/
├── README.md
├── package.json
├── .gitignore
└── exNN/
    ├── index.html
    ├── README.md
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js        # Có ở các bài tương tác JavaScript
    └── images/              # Tài nguyên ảnh & preview.svg của bài
```

---

## 4. Điểm nhấn các bài thực hành Chương 2, 3 và 4

- **`ex12` – `ex15` (Chương 2)**: Ứng dụng In lịch tờ (`Date`), Đồng hồ số LED (`setInterval`), Chuyên đề 6 kỳ quan Việt Nam (`CSS Grid` & `<dialog>`), Máy tính bỏ túi 4×5 (bộ phân tích biểu thức đệ quy an toàn + bàn phím vật lý).
- **`ex16` — Danh sách việc cần làm (To-do List)**: Quản lý mảng công việc trong JS, thêm mới qua `<form class="thanh-nhap">`, bật/tắt hoàn thành (`li.done`, `.o-kiem`, `.ten-viec`), xoá việc (`.nut-xoa`), tự động cập nhật bộ đếm `"Còn X việc chưa hoàn thành"` tại `.chan-trang` và đồng bộ `localStorage`.
- **`ex17` — Kiểm tra biểu mẫu (Form Validation)**: Kiểm tra trực tiếp (`input` & `submit`) cho `<form class="the-dk">` gồm Họ tên (≥ 2 ký tự), Email (Regex tên miền), Mật khẩu (≥ 6 ký tự) và Xác nhận mật khẩu với phản hồi trực quan `input.ok` / `input.loi` và `.tb.ok` / `.tb.loi`.
- **`ex18` – `ex19` (Chương 3)**: Bài báo 2 cột Bông điên điển (`.cot-bai` `2fr 1fr`, drop-cap `:first-of-type::first-letter`, `<aside>` danh sách `columns: 2`) và Trang địa danh Mũi Né (`300px 1fr`, `text-shadow` kép, khung `2px dashed #E07B00`).

- **ex20–ex24 · CSS3** — Bộ lọc ảnh, Grid Areas, chuyển sáng/tối, thư viện ảnh và bảng giá.
- **ex25–ex30 · Bootstrap** — Trang du lịch, đăng ký CLB, thẻ danh thắng, trình chiếu, bảng điểm và bảng điều khiển.

Mỗi bài Bootstrap có tài nguyên cục bộ trong `vendor/`, hướng dẫn và kiểm thử riêng. Ví dụ, chạy `npm run ex25` để mở riêng bài 25 tại http://localhost:3025. Dùng `npm start` khi cần duyệt toàn bộ kho.

---

## 5. Cách chạy dự án

1. Mở trực tiếp tệp `exNN/index.html` trên trình duyệt (Chrome, Edge, Firefox).
2. Hoặc dùng Node.js tại thư mục gốc:
   ```bash
   npm start
   ```
