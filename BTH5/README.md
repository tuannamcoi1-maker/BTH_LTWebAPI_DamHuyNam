# ==================================================
# 0. ĐĂNG KÝ TÀI KHOẢN (Chạy cái này trước nếu DB trống)
# ==================================================

### 0.1 Đăng ký tài khoản ADMIN
POST http://localhost:3000/api/register
Content-Type: application/json

{
    "username": "admin",
    "password": "tuannamcoi1",
    "email": "admin@gmail.com",
    "phone": "0988777666",
    "role": "admin"
}

### 0.2 Đăng ký tài khoản USER THƯỜNG
POST http://localhost:3000/api/register
Content-Type: application/json

{
    "username": "userthuong",
    "password": "123456",
    "email": "userthuong@gmail.com",
    "phone": "0911222333",
    "role": "user"
}


# ==================================================
# 1. ĐĂNG NHẬP (Lấy Token tự động)
# ==================================================

### 1.1 Đăng nhập ADMIN (Để lấy quyền Sửa/Xóa)
# @name loginAdmin
POST http://localhost:3000/api/login
Content-Type: application/json

{
    "username": "admin",
    "password": "tuannamcoi1"
}

### Lưu Token Admin vào biến
@adminToken = {{loginAdmin.response.body.token}}


### 1.2 Đăng nhập USER THƯỜNG (Để test quyền bị hạn chế)
# @name loginUser
POST http://localhost:3000/api/login
Content-Type: application/json

{
    "username": "userthuong", 
    "password": "123456"
}

### Lưu Token User vào biến
@userToken = {{loginUser.response.body.token}}


# ==================================================
# 2. KIỂM TRA BÀI 1 & 2: QUẢN LÝ SINH VIÊN 
# ==================================================

### [User] [Admin] Xem danh sách Sinh Viên (Thành công)
GET http://localhost:3000/api/sinhviens
Authorization: Bearer {{userToken}}

### [User] [Admin] Thêm Sinh Viên mới (Thành công)
POST http://localhost:3000/api/sinhviens
Authorization: Bearer {{userToken}}
Content-Type: application/json

{
  "MaSV": "SV_TEST_99",
  "Ten_SV": "Sinh Vien Test",
  "Gioi_tinh": "Nam",
  "Dia_chi": "Hai Phong",
  "Ngay_sinh": "2000-01-01"
}

### [User] Thử Xóa, Sửa Sinh Viên (Phải thất bại - 403 Forbidden)
DELETE http://localhost:3000/api/sinhviens/SV_TEST_99
Authorization: Bearer {{userToken}}

### [Admin] Sửa Sinh Viên (Thành công)
PUT http://localhost:3000/api/sinhviens/SV_TEST_99
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "Ten_SV": "Sinh Vien Da Update",
  "Gioi_tinh": "Nu",
  "Dia_chi": "Quang Ninh",
  "Ngay_sinh": "2000-05-05"
}

### [Admin] Xóa Sinh Viên (Thành công)
DELETE http://localhost:3000/api/sinhviens/SV_TEST_99
Authorization: Bearer {{adminToken}}


# ==================================================
# 3. KIỂM TRA BÀI 3: QUẢN LÝ NHÂN VIÊN
# ==================================================

### [User] [Admin] Xem danh sách Nhân viên
GET http://localhost:3000/api/nhanviens
Authorization: Bearer {{userToken}}

### [User] [Admin] Thêm Nhân viên mới
POST http://localhost:3000/api/nhanviens
Authorization: Bearer {{userToken}}
Content-Type: application/json

{
  "MANV": "NV_TEST_01",
  "HOTEN": "Nhan Vien Test",
  "NGAYSINH": "1999-01-01",
  "PHAI": "Nam",
  "DIACHI": "Ha Noi",
  "MAPB": "PB01"
}

### [User] Thử Xóa, Sửa Nhân viên (Phải thất bại - 403 Forbidden)
DELETE http://localhost:3000/api/nhanviens/NV_TEST_01
Authorization: Bearer {{userToken}}

### [Admin] Sửa Nhân viên
PUT http://localhost:3000/api/nhanviens/NV_TEST_01
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "HOTEN": "Nhan Vien Test Da Sua",
  "NGAYSINH": "1999-01-01",
  "PHAI": "Nu",
  "DIACHI": "Ho Chi Minh",
  "MAPB": "PB01"
}

### [Admin] Xóa Nhân viên
DELETE http://localhost:3000/api/nhanviens/NV_TEST_01
Authorization: Bearer {{adminToken}}


# ==================================================
# 4. KIỂM TRA BÀI 4: QUẢN LÝ SÁCH
# ==================================================

### [User] [Admin] Xem danh sách Sách
GET http://localhost:3000/api/sachs
Authorization: Bearer {{userToken}}

### [User] [Admin] Thêm Sách mới
POST http://localhost:3000/api/sachs
Authorization: Bearer {{userToken}}
Content-Type: application/json

{
  "MASH": "SACH_01",
  "TENSACH": "Lap Trinh Node.js",
  "TACGIA": "Tuannamcoi",
  "NHAXB": "NXB Giao Duc",
  "NAMXB": 2024
}

### [User] Thử Xóa, Sửa Sách (Phải thất bại - 403 Forbidden)
DELETE http://localhost:3000/api/sachs/SACH_01
Authorization: Bearer {{userToken}}

### [Admin] Sửa Sách
PUT http://localhost:3000/api/sachs/SACH_01
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "TENSACH": "Lap Trinh Node.js Nang Cao",
  "TACGIA": "Tuannamcoi",
  "NHAXB": "NXB Tre",
  "NAMXB": 2025
}

### [Admin] Xóa Sách
DELETE http://localhost:3000/api/sachs/SACH_01
Authorization: Bearer {{adminToken}}


# ==================================================
# 5. KIỂM TRA BÀI 5: QUẢN LÝ DỰ ÁN
# ==================================================

### [User] [Admin] Xem danh sách Dự án
GET http://localhost:3000/api/duans
Authorization: Bearer {{userToken}}

### [User] [Admin] Thêm Dự án mới
POST http://localhost:3000/api/duans
Authorization: Bearer {{userToken}}
Content-Type: application/json

{
  "MaDA": "DA_TEST",
  "TenDA": "Du An Web API",
  "DiadiemDA": "Online",
  "MasoDV": "DV01"
}

### [User] Thử Xóa, Sửa Dự án (Phải thất bại - 403 Forbidden)
DELETE http://localhost:3000/api/duans/DA_TEST
Authorization: Bearer {{userToken}}

### [Admin] Sửa Dự án
PUT http://localhost:3000/api/duans/DA_TEST
Authorization: Bearer {{adminToken}}
Content-Type: application/json

{
  "TenDA": "Du An Web API Hoan Thien",
  "DiadiemDA": "Offline",
  "MasoDV": "DV01"
}

### [Admin] Xóa Dự án
DELETE http://localhost:3000/api/duans/DA_TEST
Authorization: Bearer {{adminToken}}