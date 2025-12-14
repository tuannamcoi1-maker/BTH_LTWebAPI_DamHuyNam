
//----------------------------------------------------BTH4----------------------------------------------------------//
//----------------------------------------------------Bai1----------------------------------------------------------//
Câu,Chức năng,Phương thức,Đường dẫn (URL) & Tham số,Cách test

Câu 1 (Tất cả SP): http://localhost:3000/api/sanpham

Câu 2 (Chi tiết SP - thay SP001 bằng mã bạn muốn xem): http://localhost:3000/api/sanpham/SP001

Câu 3 (Tất cả Danh mục): http://localhost:3000/api/danhmuc

Câu 4 (SP thuộc danh mục Điện tử - DM01): http://localhost:3000/api/danhmuc/DM01/sanpham

Câu 5: Thêm mới sản phẩm

Method: Chọn POST

URL: http://localhost:3000/api/sanpham

Body: Chọn tab Body -> chọn raw -> chọn JSON. Dán đoạn code sau vào:

JSON

{
  "Ma": "SP999",
  "Ten": "Laptop Gaming Test",
  "DonGia": 15000000,
  "MaDanhMuc": "DM02"
}
Nhấn Send.

Câu 6: Cập nhật sản phẩm

Method: Chọn PUT

URL: http://localhost:3000/api/sanpham/SP999 (Lưu ý: Mã trên URL phải khớp mã SP cần sửa).

Body: Chọn tab Body -> raw -> JSON:

JSON

{
  "Ten": "Laptop Gaming Đã Sửa Tên",
  "DonGia": 18000000,
  "MaDanhMuc": "DM02"
}
Nhấn Send.

Câu 7: Xóa sản phẩm

Method: Chọn DELETE

URL: http://localhost:3000/api/sanpham/SP999

Body: Không cần điền gì cả.

Nhấn Send.

Câu 8 (Tìm SP có chữ "Dell"): http://localhost:3000/api/sanpham/timkiem?ten=Dell

Câu 9 (Lấy trang 1, 5 món, giá giảm dần): http://localhost:3000/api/sanpham?page=1&size=5&sort=DonGia,desc

Câu 10 (Xem thống kê): http://localhost:3000/api/thongke/sanpham-danhmuc

//----------------------------------------------------Bai2----------------------------------------------------------//
1. API lấy danh sách tất cả nhân viên
Chức năng: Lấy danh sách tất cả nhân viên, bao gồm thông tin phòng ban (TENPB).

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/nhanvien

2. API lấy thông tin chi tiết nhân viên
Chức năng: Lấy thông tin chi tiết của một nhân viên theo Mã NV.

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/nhanvien/1 (Thay 1 bằng Mã NV bạn muốn xem).

3. API thêm mới nhân viên
Chức năng: Thêm mới một nhân viên vào hệ thống với đầy đủ thông tin cá nhân và phòng ban.

Phương thức: POST.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/nhanvien.

Cách test:

Method: POST.

Body (JSON):

JSON

{ "MANV": 6, "HOTEN": "NV Mới", "NGAYSINH": "2000-01-01", "PHAI": "Nam", "DIACHI": "Hà Nội", "MAPB": 101 }
Nhấn Send.

4. API cập nhật thông tin nhân viên
Chức năng: Cập nhật thông tin của nhân viên theo Mã NV.

Phương thức: PUT.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/nhanvien/6 (Thay 6 bằng Mã NV cần sửa).

Cách test:

Method: PUT.

Body (JSON): (Chỉ cần gửi các trường muốn cập nhật, ví dụ: tên và địa chỉ)

JSON

{ "HOTEN": "Nguyễn Văn A (Đã sửa)", "DIACHI": "TP.HCM" }
Nhấn Send.

5. API xóa nhân viên
Chức năng: Xóa một nhân viên khỏi hệ thống theo Mã NV, đồng thời xóa dữ liệu công liên quan trong bảng Cong.

Phương thức: DELETE.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/nhanvien/6 (Thay 6 bằng Mã NV cần xóa).

6. API lấy danh sách phòng ban
Chức năng: Lấy danh sách toàn bộ phòng ban trong công ty.

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/phongban.

7. API lấy nhân viên theo phòng ban
Chức năng: Lấy danh sách nhân viên thuộc một phòng ban cụ thể.

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/phongban/101/nhanvien (Thay 101 bằng Mã PB).

8. API lấy danh sách công trình
Chức năng: Lấy danh sách các công trình, bao gồm địa điểm và thời gian thi công.

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/congtrinh.

9. API phân công nhân viên tham gia công trình
Chức năng: Phân công một nhân viên (MANV) tham gia một công trình (MACT) trong một số ngày công cụ thể (SLNGAYCONG).

Phương thức: POST.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/cong.

Cách test:

Method: POST.

Body (JSON): (Kiểm tra lỗi ER_DUP_ENTRY nếu trùng MANV và MACT)

JSON

{ "MANV": 2, "MACT": 3, "SLNGAYCONG": 15 }
Nhấn Send.

10. API thống kê số ngày công của nhân viên
Chức năng: Thống kê tổng số ngày công mà một nhân viên đã làm trên các công trình.

Phương thức: GET.

Đường dẫn (URL) & Tham số: http://localhost:3000/api/thongke/nhanvien/1/ngaycong (Thay 1 bằng Mã NV).