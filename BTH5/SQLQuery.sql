CREATE DATABASE bth5 CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE bth5;

CREATE TABLE Users (
  username NVARCHAR(100),
  password VARCHAR(255),
  email VARCHAR(100),
  phone VARCHAR(20),
  role VARCHAR(50)
);

---------------------- Tạo database bai 2 --------
-- 1. Bảng Môn Học
CREATE TABLE MonHoc (
    MaMH VARCHAR(10) PRIMARY KEY,
    Ten_mon VARCHAR(100),
    Chuyen_nganh VARCHAR(50),
    So_hoc_trinh INT
);
-- 2. Bảng Sinh Viên
CREATE TABLE SinhVien (
    MaSV VARCHAR(10) PRIMARY KEY,
    Ten_SV VARCHAR(100),
    Gioi_tinh VARCHAR(10),
    Dia_chi VARCHAR(200),
    Ngay_sinh DATE
);
-- 3. Bảng Giáo Viên
CREATE TABLE GiaoVien (
    MaGV VARCHAR(10) PRIMARY KEY,
    Ten_GV VARCHAR(100),
    Chuyen_nganh VARCHAR(50),
    Dia_chi VARCHAR(200),
    Dien_thoai VARCHAR(20)
);
-- 4. Bảng Điểm (Kết nối SinhVien và MonHoc)
CREATE TABLE BangDiem (
    MaSV VARCHAR(10),
    Ma_mon VARCHAR(10),
    Diem FLOAT,
    PRIMARY KEY (MaSV, Ma_mon),
    FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV),
    FOREIGN KEY (Ma_mon) REFERENCES MonHoc(MaMH)
);
-- 5. Bảng GV_DAY (Kết nối GiaoVien và MonHoc)
CREATE TABLE GV_DAY (
    MaGV VARCHAR(10),
    MaMH VARCHAR(10),
    PRIMARY KEY (MaGV, MaMH),
    FOREIGN KEY (MaGV) REFERENCES GiaoVien(MaGV),
    FOREIGN KEY (MaMH) REFERENCES MonHoc(MaMH)
);


-- --- THÊM DỮ LIỆU MẪU ---

INSERT INTO MonHoc VALUES 
('CSDL', 'Cơ sở dữ liệu', 'CNTT', 3),
('LTM', 'Lập trình mạng', 'CNTT', 4),
('TRR', 'Toán rời rạc', 'Toán', 3);
INSERT INTO SinhVien VALUES 
('SV01', 'Nguyễn Văn A', 'Nam', 'Hà Nội', '2003-01-15'),
('SV02', 'Trần Thị B', 'Nữ', 'Hải Phòng', '2003-05-20'),
('SV03', 'Lê Văn C', 'Nam', 'Đà Nẵng', '2003-11-10');
INSERT INTO GiaoVien VALUES 
('GV01', 'Phạm Văn D', 'CNTT', 'Hà Nội', '0901234567'),
('GV02', 'Nguyễn Thị E', 'Toán', 'Nam Định', '0912345678');
INSERT INTO BangDiem VALUES 
('SV01', 'CSDL', 8.5), ('SV01', 'LTM', 7.0),
('SV02', 'CSDL', 9.0), ('SV03', 'TRR', 6.5);
INSERT INTO GV_DAY VALUES 
('GV01', 'CSDL'), ('GV01', 'LTM'), ('GV02', 'TRR');



---------------------- Tạo database bai 3 --------
-- 1. Bảng Phòng Ban
CREATE TABLE Phongban (
    MAPB VARCHAR(10) PRIMARY KEY,
    TENPB VARCHAR(100)
);
-- 2. Bảng Nhân Viên
CREATE TABLE NhanVien (
    MANV VARCHAR(10) PRIMARY KEY,
    HOTEN VARCHAR(100),
    NGAYSINH DATE,
    PHAI VARCHAR(10),
    DIACHI VARCHAR(200),
    MAPB VARCHAR(10),
    FOREIGN KEY (MAPB) REFERENCES Phongban(MAPB)
);
-- 3. Bảng Công Trình
CREATE TABLE Congtrinh (
    MACT VARCHAR(10) PRIMARY KEY,
    TENCT VARCHAR(100),
    DIADIEM VARCHAR(200),
    NGAYCAPGP DATE,
    NGAYKC DATE
);
-- 4. Bảng Công (Phân công lao động)
CREATE TABLE Cong (
    MACT VARCHAR(10),
    MANV VARCHAR(10),
    SLNGAYCONG INT,
    PRIMARY KEY (MACT, MANV),
    FOREIGN KEY (MACT) REFERENCES Congtrinh(MACT),
    FOREIGN KEY (MANV) REFERENCES NhanVien(MANV)
);


-- --- THÊM DỮ LIỆU MẪU ---
INSERT INTO Phongban VALUES 
('PB01', 'Phòng Kỹ Thuật'), ('PB02', 'Phòng Kế Toán');
INSERT INTO NhanVien VALUES 
('NV01', 'Trần Hưng Đạo', '1980-09-01', 'Nam', 'Quận 1, TP.HCM', 'PB01'),
('NV02', 'Võ Thị Sáu', '1995-12-12', 'Nữ', 'Bà Rịa', 'PB02');
INSERT INTO Congtrinh VALUES 
('CT01', 'Khách sạn Hilton', 'Đà Nẵng', '2023-01-01', '2023-02-01'),
('CT02', 'Cầu Mỹ Thuận 2', 'Vĩnh Long', '2022-05-15', '2022-06-01');
INSERT INTO Cong VALUES 
('CT01', 'NV01', 15), ('CT01', 'NV02', 20), ('CT02', 'NV01', 10);



---------------------- Tạo database bai 4 --------
-- 1. Bảng Độc Giả
CREATE TABLE Docgia (
    MADG VARCHAR(10) PRIMARY KEY,
    HOTEN VARCHAR(100),
    NGAYSINH DATE,
    DIACHI VARCHAR(200),
    NGHENGHIEP VARCHAR(100)
);
-- 2. Bảng Sách
CREATE TABLE Sach (
    MASH VARCHAR(10) PRIMARY KEY,
    TENSACH VARCHAR(200),
    TACGIA VARCHAR(100),
    NHAXB VARCHAR(100),
    NAMXB INT
);
-- 3. Bảng Đầu Sách (Các bản copy của sách)
CREATE TABLE Dausach (
    MADAUSACH VARCHAR(10) PRIMARY KEY,
    BAN VARCHAR(50),
    TAP VARCHAR(50),
    MASH VARCHAR(10),
    FOREIGN KEY (MASH) REFERENCES Sach(MASH)
);
-- 4. Bảng Phiếu Mượn
CREATE TABLE Phieumuon (
    SOPM VARCHAR(10) PRIMARY KEY,
    NGAYMUON DATE,
    MADG VARCHAR(10),
    FOREIGN KEY (MADG) REFERENCES Docgia(MADG)
);
-- 5. Bảng Chi Tiết Mượn
CREATE TABLE Chitietmuon (
    SOPM VARCHAR(10),
    MADAUSACH VARCHAR(10),
    NGAYTRA DATE,
    PRIMARY KEY (SOPM, MADAUSACH),
    FOREIGN KEY (SOPM) REFERENCES Phieumuon(SOPM),
    FOREIGN KEY (MADAUSACH) REFERENCES Dausach(MADAUSACH)
);


-- --- THÊM DỮ LIỆU MẪU ---
INSERT INTO Docgia VALUES ('DG01', 'Nguyễn Du', '1990-01-01', 'Hà Tĩnh', 'Nhà văn');
INSERT INTO Sach VALUES ('S01', 'Dế Mèn Phiêu Lưu Ký', 'Tô Hoài', 'Kim Đồng', 2020);
INSERT INTO Dausach VALUES ('DS01', 'Bản cứng', 'Tập 1', 'S01');
INSERT INTO Phieumuon VALUES ('PM01', '2023-12-20', 'DG01');
INSERT INTO Chitietmuon VALUES ('PM01', 'DS01', '2023-12-27');


---------------------- Tạo database bai 5 --------
-- 1. Tạo các bảng cơ bản trước
CREATE TABLE DONVI (
    MasoDV VARCHAR(10) PRIMARY KEY,
    TenDV VARCHAR(100),
    MasoNQL VARCHAR(10), -- Chưa tạo FK ngay để tránh lỗi
    Ngaybatdau DATE
);
CREATE TABLE DONVI_DIADIEM (
    MasoDV VARCHAR(10),
    DiadiemDV VARCHAR(100),
    PRIMARY KEY (MasoDV, DiadiemDV),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV)
);
CREATE TABLE DUAN (
    MaDA VARCHAR(10) PRIMARY KEY,
    TenDA VARCHAR(100),
    DiadiemDA VARCHAR(100),
    MasoDV VARCHAR(10),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV)
);
CREATE TABLE NHANVIEN2 (
    MasoNV VARCHAR(10) PRIMARY KEY,
    Hodem VARCHAR(50),
    Ten VARCHAR(50),
    Ngaysinh DATE,
    Diachi VARCHAR(200),
    Luong DECIMAL(15,2),
    Gioitinh VARCHAR(10),
    MasoNGS VARCHAR(10), -- Người giám sát (Quản lý trực tiếp)
    MasoDV VARCHAR(10),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV),
    FOREIGN KEY (MasoNGS) REFERENCES NHANVIEN2(MasoNV)
);
-- Thêm khóa ngoại cho người quản lý Đơn Vị (Mối quan hệ vòng)
ALTER TABLE DONVI 
ADD CONSTRAINT FK_DONVI_NQL 
FOREIGN KEY (MasoNQL) REFERENCES NHANVIEN2(MasoNV);
CREATE TABLE NHANVIEN_DUAN (
    MasoNV VARCHAR(10),
    MasoDA VARCHAR(10),
    Sogio FLOAT,
    PRIMARY KEY (MasoNV, MasoDA),
    FOREIGN KEY (MasoNV) REFERENCES NHANVIEN2(MasoNV),
    FOREIGN KEY (MasoDA) REFERENCES DUAN(MaDA)
);
CREATE TABLE PHUTHUOC (
    MasoNV VARCHAR(10),
    Tencon VARCHAR(100),
    Gioitinh VARCHAR(10),
    Ngaysinh DATE,
    PRIMARY KEY (MasoNV, Tencon),
    FOREIGN KEY (MasoNV) REFERENCES NHANVIEN2(MasoNV)
);


-- --- THÊM DỮ LIỆU MẪU (Cần thêm theo thứ tự logic) ---
-- B1: Thêm Đơn vị (NQL để null trước)
INSERT INTO DONVI (MasoDV, TenDV, Ngaybatdau) VALUES ('DV01', 'Nghiên Cứu', '2020-01-01');
-- B2: Thêm Nhân viên
INSERT INTO NHANVIEN2 (MasoNV, Hodem, Ten, Ngaysinh, Diachi, Luong, Gioitinh, MasoDV) 
VALUES ('NV01', 'Nguyễn', 'Tùng', '1985-05-05', 'TPHCM', 20000000, 'Nam', 'DV01');
-- B3: Cập nhật người quản lý cho Đơn vị
UPDATE DONVI SET MasoNQL = 'NV01' WHERE MasoDV = 'DV01';
-- B4: Thêm Dự án và các bảng khác
INSERT INTO DUAN VALUES ('DA01', 'Sản phẩm X', 'Bình Dương', 'DV01');
INSERT INTO NHANVIEN_DUAN VALUES ('NV01', 'DA01', 40.5);
INSERT INTO PHUTHUOC VALUES ('NV01', 'Nguyễn Tùng Con', 'Nam', '2015-06-01');
INSERT INTO DONVI_DIADIEM VALUES ('DV01', 'Tòa nhà A');