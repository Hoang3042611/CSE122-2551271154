# Bài 27 — Danh lam thắng cảnh

Xem chi tiết ba danh thắng và tra cứu kinh nghiệm, chi phí du lịch.

## Chạy thử

Mở `index.html` hoặc `bai27.html`. Từ thư mục gốc của kho mã, chạy `npm run ex27` rồi truy cập http://localhost:3027.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

Ba thẻ dùng lưới 1/2/3 cột. Nhấn Esc để đóng chi tiết. Dùng ↑, ↓, Home và End để chuyển giữa tiêu đề câu hỏi, Enter để mở. Mỗi lần chỉ mở một câu trả lời.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Mở ba hộp thoại chi tiết và kiểm tra khi mở mục chi phí thì phần kinh nghiệm đóng.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex27/tests/browser.cjs
node ex27/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Danh lam thắng cảnh](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
