# Bài 25 — Khám phá Việt Nam

Khám phá Hạ Long, Bản Giốc và Fansipan với CSE.TLU Travel.

## Chạy thử

Mở `index.html` hoặc `bai25.html`. Từ thư mục gốc của kho mã, chạy `npm run ex25` rồi truy cập http://localhost:3025.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

Menu tự thu gọn trên điện thoại và đánh dấu vị trí hiện tại. Mỗi nút Xem thêm mở đúng mô tả của điểm đến. Phím Esc đóng hộp thoại.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Thu nhỏ cửa sổ để thử menu. Mở thông tin từng điểm đến và kiểm tra nút đặt tour.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex25/tests/browser.cjs
node ex25/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Khám phá Việt Nam](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
