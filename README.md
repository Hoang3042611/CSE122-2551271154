# CSE122 — Bài Tập Thực Hành Lập Trình Web

Kho lưu trữ toàn bộ bài tập thực hành học phần **Lập trình Web (CSE122)** — Khoa Công nghệ Thông tin, Trường Đại học Thủy Lợi (CSE.TLU).

---

## 1. Giới thiệu

Dự án tổng hợp các bài thực hành xây dựng giao diện và ứng dụng web phía client theo chuẩn hiện đại:
- Sử dụng **HTML5 ngữ nghĩa** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<footer>`) và thuộc tính hỗ trợ trợ năng (**WAI-ARIA**).
- Tổ chức **CSS3** với biến màu trong `:root` (CSS Custom Properties), bố cục **Flexbox / CSS Grid**, thiết kế **Responsive** cho cả máy tính và thiết bị di động, hỗ trợ tự động chế độ tối (`prefers-color-scheme: dark`).
- Lập trình tương tác bằng **JavaScript (ES6+)** tách biệt hoàn toàn khỏi HTML (`addEventListener`, kiểm tra dữ liệu đầu vào, xử lý DOM mượt mà).

---

## 2. Tác giả

| Thông tin | Chi tiết |
| :--- | :--- |
| **Họ và tên** | Phạm Huy Hoàng |
| **Mã sinh viên** | `2551271154` |
| **Lớp** | `67ANM1` |
| **Học phần** | Lập trình Web (`CSE122`) |
| **Email** | `phamhuyhoang407@gmail.com` |

---

## 3. Công nghệ sử dụng

- **HTML5**: Semantic Elements, HTML Forms (`autocomplete`, `inputmode`), WAI-ARIA (`aria-label`, `aria-live`, `aria-required`, `aria-describedby`).
- **CSS3**: CSS Variables (`:root`), Flexbox, CSS Grid, Media Queries, Dark Mode (`@media (prefers-color-scheme: dark)`), `:focus-visible`.
- **JavaScript (ES6+)**: `const` / `let`, Arrow Functions, Template Literals, DOM Manipulation, `Date` API, Form Validation.
- **Công cụ**: Visual Studio Code, Git & GitHub (Conventional Commits).

---

## 4. Cấu trúc thư mục

Mỗi bài thực hành được đặt độc lập trong một thư mục `exXX/` tuân thủ quy chuẩn tên tiếng Anh và đường dẫn tương đối:

```text
CSE122-2551271154/
├── README.md
├── ex01/ ... ex11/          # Chương 1 — HTML5 Cơ bản
└── ex12/ ... ex15/          # Chương 2 — JavaScript
    ├── index.html           # Trang chính của bài thực hành
    ├── css/
    │   └── style.css        # Định dạng giao diện, biến CSS & responsive
    ├── js/
    │   └── script.js        # Logic xử lý sự kiện & DOM bằng ES6+
    └── images/              # Tài nguyên hình ảnh của bài (tên tiếng Anh)
```

### Danh sách bài thực hành

#### Chương 1 — HTML5 Cơ bản
| Thư mục | Tên bài thực hành | Mã nguồn |
| :--- | :--- | :--- |
| `ex01` | Bài 1 — Trang thơ “Bốn mùa” | [Xem bài](./ex01/index.html) |
| `ex02` | Bài 2 — Trang quảng cáo tour du lịch | [Xem bài](./ex02/index.html) |
| `ex03` | Bài 3 — Trang giới thiệu Vịnh Hạ Long | [Xem bài](./ex03/index.html) |
| `ex04` | Bài 4 — Trang giới thiệu thành phố Đà Nẵng | [Xem bài](./ex04/index.html) |
| `ex05` | Bài 5 — Trang công ty hoa tươi | [Xem bài](./ex05/index.html) |
| `ex06` | Bài 6 — Bảng danh sách món ăn | [Xem bài](./ex06/index.html) |
| `ex07` | Bài 7 — Trang khuyến mãi sản phẩm | [Xem bài](./ex07/index.html) |
| `ex08` | Bài 8 — Trang tin nhiều chuyên mục | [Xem bài](./ex08/index.html) |
| `ex09` | Bài 9 — Trang hồ sơ cá nhân (CV) | [Xem bài](./ex09/index.html) |
| `ex10` | Bài 10 — Trang liên hệ (Biểu mẫu HTML) | [Xem bài](./ex10/index.html) |
| `ex11` | Bài 11 — Thư viện ảnh (`figure` / `figcaption`) | [Xem bài](./ex11/index.html) |

#### Chương 2 — JavaScript
| Thư mục | Tên bài thực hành | Kỹ năng trọng tâm | Mã nguồn |
| :--- | :--- | :--- | :--- |
| `ex12` | Bài 12 — In lịch | Form nhập liệu, `addEventListener`, `Date` (`getDay`, `getMonth`, `getHours`), kiểm tra ngày hợp lệ | [Xem bài](./ex12/index.html) |
| `ex13` | Bài 13 — Đồng hồ số | `Date`, `setInterval`, tách chữ số ghép ảnh LED động `hh:mm:ss`, lời chào theo buổi | [Xem bài](./ex13/index.html) |
| `ex14` | Bài 14 — Trang 6 kỳ quan thiên nhiên Việt Nam | CSS Grid đa cột, `:nth-child(even)`, thẻ ngữ nghĩa, hộp thoại `<dialog>` xem chi tiết | [Xem bài](./ex14/index.html) |
| `ex15` | Bài 15 — Máy tính đơn giản (JavaScript) | Bàn phím lưới 4×5, bộ phân tích biểu thức an toàn (`+ − × ÷ % ()`), hỗ trợ bàn phím vật lý | [Xem bài](./ex15/index.html) |

---

## 5. Cách chạy dự án

1. **Clone repository về máy**:
   ```bash
   git clone https://github.com/Hoang3042611/CSE122-2551271154.git
   cd CSE122-2551271154
   ```
2. **Mở bài thực hành bất kỳ**:
   - **Cách 1 (Trực tiếp)**: Mở tệp `exXX/index.html` (ví dụ `ex12/index.html`) bằng trình duyệt Chrome, Edge hoặc Firefox.
   - **Cách 2 (VS Code Live Server)**: Mở thư mục gốc bằng VS Code, nhấp chuột phải vào `exXX/index.html` và chọn **Open with Live Server**.

---

## 6. Ảnh minh hoạ & Demo tiêu biểu

### Chương 2 — JavaScript
| Bài 13 — Đồng hồ số LED (`ex13`) | Bài 14 — 6 kỳ quan thiên nhiên VN (`ex14`) | Bài 15 — Máy tính đơn giản (`ex15`) |
| :---: | :---: | :---: |
| ![Demo Bài 13 Đồng hồ số LED](./ex13/images/preview.svg) | ![Demo Bài 14 6 kỳ quan thiên nhiên Việt Nam](./ex14/images/preview.svg) | ![Demo Bài 15 Máy tính đơn giản](./ex15/images/preview.svg) |

### Chương 1 — HTML5 Cơ bản
| Vịnh Hạ Long (`ex03`, `ex11`) | Đà Nẵng (`ex04`) | Hang Sơn Đoòng (`ex11`) |
| :---: | :---: | :---: |
| ![Vịnh Hạ Long](./ex11/images/01-ha-long-bay.jpg) | ![Đà Nẵng](./ex04/images/da-nang.jpg) | ![Hang Sơn Đoòng](./ex11/images/02-son-doong-cave.jpg) |
