# Bài 26 — Đăng ký tham gia CLB Lập trình Web

Biểu mẫu đăng ký câu lạc bộ với kiểm tra dữ liệu ngay trên trình duyệt.

## Chạy thử

Mở `index.html` hoặc `bai26.html`. Từ thư mục gốc của kho mã, chạy `npm run ex26` rồi truy cập http://localhost:3026.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

Tên cần ít nhất hai ký tự sau khi bỏ khoảng trắng, mã sinh viên gồm 8–10 chữ số, điện thoại gồm 10 chữ số bắt đầu bằng 0. Khi có lỗi, con trỏ đến trường đầu tiên cần sửa. Nhập lại xóa cả trạng thái lỗi.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Thử bỏ trống, nhập email sai, điền đủ các trường và nhấn Nhập lại.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex26/tests/browser.cjs
node ex26/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Đăng ký tham gia CLB Lập trình Web](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
