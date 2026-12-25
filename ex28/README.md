# Bài 28 — Khám phá điểm đến

Trình chiếu ba danh thắng và xem thông tin tour theo thẻ.

## Chạy thử

Mở `index.html` hoặc `bai28.html`. Từ thư mục gốc của kho mã, chạy `npm run ex28` rồi truy cập http://localhost:3028.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

Trình chiếu dừng khi điều hướng bằng bàn phím hoặc bật giảm chuyển động. Dùng nút Tiếp tục để chạy lại. Dùng phím mũi tên khi đang chọn thẻ nội dung.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Thử hai nút chuyển ảnh, các chỉ báo, tạm dừng và đổi ba thẻ nội dung.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex28/tests/browser.cjs
node ex28/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Khám phá điểm đến](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
