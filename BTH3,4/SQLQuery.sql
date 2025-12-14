USE NodeAPI;

CREATE TABLE Users (
    id INT PRIMARY KEY,
    name NVARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20)
);

INSERT INTO Users (id, name, email, phone) VALUES
(1, N'Haleemah Redfern', 'Email1@mail.com', '01111111'),
(2, N'Aya Bostock', 'Email2@mail.com', '02222222'),
(3, N'Sohail Perez', 'Email3@mail.com', ''),
(4, N'Merryn Peck', 'Email4@mail.com', '04444444'),
(5, N'Cairon Reynolds', 'Email5@mail.com', '');


use qlbanhang;
-- 2. Tạo bảng DanhMuc trước (Vì SanPham phụ thuộc vào bảng này)
CREATE TABLE DanhMuc (
    MaDanhMuc VARCHAR(20) NOT NULL,
    TenDanhMuc VARCHAR(100) NOT NULL,
    PRIMARY KEY (MaDanhMuc)
);
-- 3. Tạo bảng SanPham
CREATE TABLE SanPham (
    Ma VARCHAR(20) NOT NULL,
    Ten VARCHAR(150) NOT NULL,
    DonGia DECIMAL(15, 2) DEFAULT 0, -- Dùng DECIMAL để lưu tiền tệ chính xác
    MaDanhMuc VARCHAR(20),
    PRIMARY KEY (Ma),
    -- Tạo khóa ngoại liên kết sang bảng DanhMuc
    CONSTRAINT FK_SanPham_DanhMuc FOREIGN KEY (MaDanhMuc)
    REFERENCES DanhMuc(MaDanhMuc)
    ON DELETE SET NULL -- Nếu xóa danh mục, mã danh mục ở sản phẩm sẽ về NULL (tùy chọn)
    ON UPDATE CASCADE -- Nếu sửa mã danh mục, bên sản phẩm tự cập nhật theo
);

-- 4. Thêm dữ liệu cho bảng DanhMuc
INSERT INTO DanhMuc (MaDanhMuc, TenDanhMuc) VALUES
('DM01', 'Điện tử'),
('DM02', 'Thời trang'),
('DM03', 'Gia dụng'),
('DM04', 'Sách'),
('DM05', 'Thực phẩm');

-- 5. Thêm dữ liệu cho bảng SanPham
-- Lưu ý: MaDanhMuc phải khớp với các mã đã tạo ở trên
INSERT INTO SanPham (Ma, Ten, DonGia, MaDanhMuc) VALUES
('SP001', 'Laptop Dell XPS 13', 25000000, 'DM01'),
('SP002', 'Áo thun Polo nam', 350000, 'DM02'),
('SP003', 'Nồi cơm điện Toshiba', 1200000, 'DM03'),
('SP004', 'Đắc Nhân Tâm', 86000, 'DM04'),
('SP005', 'Điện thoại iPhone 15', 32000000, 'DM01');



-- 1. Bảng Phòng Ban (Tạo trước vì Nhân viên cần tham chiếu tới nó)
CREATE TABLE PhongBan (
    MAPB INT PRIMARY KEY,
    TENPB VARCHAR(100) NOT NULL
);

-- 2. Bảng Công Trình (Tạo trước vì bảng Cong cần tham chiếu tới nó)
CREATE TABLE CongTrinh (
    MACT INT PRIMARY KEY,
    TENCT VARCHAR(100) NOT NULL,
    DIADIEM VARCHAR(200),
    NGAYCAPGP DATE, -- Ngày cấp giấy phép
    NGAYKC DATE     -- Ngày khởi công
);

-- 3. Bảng Nhân Viên (Có khóa ngoại trỏ về PhongBan)
CREATE TABLE NhanVien (
    MANV INT PRIMARY KEY,
    HOTEN VARCHAR(100) NOT NULL,
    NGAYSINH DATE,
    PHAI VARCHAR(10), -- Nam/Nữ
    DIACHI VARCHAR(200),
    MAPB INT,
    FOREIGN KEY (MAPB) REFERENCES PhongBan(MAPB)
);

-- 4. Bảng Công (Bảng trung gian: Chấm công nhân viên tại công trình)
CREATE TABLE Cong (
    MANV INT,
    MACT INT,
    SLNGAYCONG INT, -- Số lượng ngày công
    PRIMARY KEY (MANV, MACT), -- Một nhân viên tại 1 công trình chỉ xuất hiện 1 lần
    FOREIGN KEY (MANV) REFERENCES NhanVien(MANV),
    FOREIGN KEY (MACT) REFERENCES CongTrinh(MACT)
);

-- BƯỚC 1: Thêm dữ liệu nền (3 Phòng ban, 3 Công trình)
INSERT INTO PhongBan (MAPB, TENPB) VALUES
(101, 'Phòng Kỹ Thuật'),
(102, 'Phòng Kế Toán'),
(103, 'Phòng Hành Chính');

INSERT INTO CongTrinh (MACT, TENCT, DIADIEM, NGAYCAPGP, NGAYKC) VALUES
(1, 'Khách sạn Hilton', 'Đà Nẵng', '2023-01-10', '2023-02-15'),
(2, 'Cầu Mỹ Thuận 2', 'Vĩnh Long', '2022-05-20', '2022-06-01'),
(3, 'Chung cư VinHome', 'Hà Nội', '2023-08-15', '2023-09-10');

-- BƯỚC 2: Thêm 5 NHÂN VIÊN (Đây là 5 ví dụ chính bạn cần)
INSERT INTO NhanVien (MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB) VALUES
(1, 'Nguyễn Văn Nam', '1990-05-12', 'Nam', 'Hà Nội', 101),      -- Kỹ thuật
(2, 'Trần Thị Mai', '1995-08-20', 'Nu', 'Hải Phòng', 102),     -- Kế toán
(3, 'Lê Văn Hùng', '1988-11-05', 'Nam', 'Đà Nẵng', 101),       -- Kỹ thuật
(4, 'Phạm Thu Hương', '1998-02-14', 'Nu', 'TP.HCM', 103),      -- Hành chính
(5, 'Hoàng Tuấn Anh', '1992-12-30', 'Nam', 'Cần Thơ', 101);    -- Kỹ thuật

-- BƯỚC 3: Thêm dữ liệu chấm công (Liên kết NV và Công trình)
INSERT INTO Cong (MANV, MACT, SLNGAYCONG) VALUES
(1, 1, 25), -- Ông Nam làm ở Khách sạn Hilton 25 ngày
(1, 2, 5),  -- Ông Nam chạy sang Cầu Mỹ Thuận làm thêm 5 ngày
(3, 1, 30), -- Ông Hùng làm ở Khách sạn Hilton 30 ngày
(5, 2, 28), -- Ông Tuấn Anh làm ở Cầu Mỹ Thuận 28 ngày
(5, 3, 10); -- Ông Tuấn Anh làm ở VinHome 10 ngày
