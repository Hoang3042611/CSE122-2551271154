# Bài 29 — Danh sách sinh viên

Tra cứu điểm và trạng thái của 42 sinh viên minh họa theo trang.

## Chạy thử

Mở `index.html` hoặc `bai29.html`. Từ thư mục gốc của kho mã, chạy `npm run ex29` rồi truy cập http://localhost:3029.

Trang dùng Bootstrap 5.3.8 có sẵn trong `vendor/` (giấy phép MIT). Giao diện trong `css/style.css`, tương tác trong `js/script.js`. Dữ liệu minh họa chạy tại trình duyệt, không gửi đến máy chủ.

## Cách hoạt động

42 dòng minh họa chia thành 9 trang, tối đa 5 dòng mỗi trang. Trang cuối có 2 dòng. Ngưỡng minh họa là 6 điểm. Chỉ vùng bảng cuộn ngang trên màn hình hẹp.

Giao diện mặc định theo hệ điều hành. Nút chuyển sáng/tối lưu lựa chọn trong trình duyệt khi được phép.

## Kiểm tra thủ công

Chuyển giữa các trang, thử hai đầu danh sách và cuộn bảng ở màn hình hẹp.

## Kiểm thử tự động

Cần Node.js và Google Chrome. Từ thư mục gốc, cài công cụ kiểm thử một lần và chạy bài này.

```bash
npm install --no-save --package-lock=false playwright-core@1.66.1 axe-core@4.14.1
node ex29/tests/browser.cjs
node ex29/tests/accessibility.cjs
```

Bộ thử kiểm tra bố cục ở 320, 360, 768 và 1300 px, liên kết nội bộ, chế độ màu và các tương tác chính.

Bộ kiểm tra axe-core rà soát các quy tắc trợ năng ở 360 và 1300 px cho cả chế độ sáng và tối. Vẫn cần thử thủ công bằng bàn phím.

## Ảnh giao diện

![Danh sách sinh viên](images/preview.svg)

## Tác giả

Phạm Huy Hoàng · 2551271154 · 67ANM1 · CSE122
