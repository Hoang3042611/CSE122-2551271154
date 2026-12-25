# Bài 30 — Bảng điều khiển

Theo dõi tình hình nộp bài, điểm trung bình và tiến độ từng chương.

## Chạy thử

Mở `index.html` hoặc `bai30.html`. Từ thư mục gốc của kho mã, chạy `npm run ex30` rồi truy cập http://localhost:3030.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

Các thanh biểu diễn 128/160 chỗ, 96/128 đã nộp, 32/128 chưa nộp và 7,8/10 điểm. Nút Xuất báo cáo tạo tệp CSV UTF-8 từ số liệu đang hiển thị.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Kiểm tra tỉ lệ nộp bài, chuyển mục bên trái và mở báo cáo CSV tải về.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex30/tests/browser.cjs
node ex30/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Bảng điều khiển](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
