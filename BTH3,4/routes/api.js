import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { hanghoaController } from "../controllers/hanghoa.controller.js";
import { sanphamController } from "../controllers/sanpham.cotroller.js";
import { nhanvienController } from "../controllers/nhanvien.controllers.js";
const router = Router();

// ----------------------- USERS -------------------------------------
router.get("/users", userController.getAll);
router.get("/users/:id", userController.getById);
router.post("/users", userController.create);
router.put("/users/:id", userController.update);
router.delete("/users/:id", userController.delete);

// ----------------------- HANGHOAS -------------------------------------
router.get("/hanghoas", hanghoaController.getAll);
router.get("/hanghoas/:MaLoai", hanghoaController.getByMaLoai);

//----------------------- SANPHAMS -------------------------------------
// --- NHÓM API SẢN PHẨM ---
// 8. Tìm kiếm (Đặt trước :ma để tránh nhầm lẫn route)
router.get("/sanpham/timkiem", sanphamController.search);
// 1. Lấy danh sách (hoặc phân trang API 9)
router.get("/sanpham", sanphamController.getAll);
// 2. Chi tiết
router.get("/sanpham/:ma", sanphamController.getDetail);
// 5. Thêm mới
router.post("/sanpham", sanphamController.create);
// 6. Cập nhật
router.put("/sanpham/:ma", sanphamController.update);
// 7. Xóa
router.delete("/sanpham/:ma", sanphamController.delete);

// --- NHÓM API DANH MỤC ---
// 3. Lấy hết danh mục
router.get("/danhmuc", sanphamController.getAllDanhMuc);
// 4. Lấy sản phẩm theo danh mục
router.get("/danhmuc/:maDanhMuc/sanpham", sanphamController.getByDanhMuc);

// --- NHÓM API THỐNG KÊ ---

// 10. Thống kê
router.get("/thongke/sanpham-danhmuc", sanphamController.getStats);


// --- NHÂN VIÊN ---
router.get("/nhanvien", nhanvienController.getAllNhanVien);           
router.get("/nhanvien/:manv", nhanvienController.getNhanVienById);    
router.post("/nhanvien", nhanvienController.createNhanVien);          
router.put("/nhanvien/:manv", nhanvienController.updateNhanVien);     
router.delete("/nhanvien/:manv", nhanvienController.deleteNhanVien);  

// --- PHÒNG BAN ---
router.get("/phongban", nhanvienController.getAllPhongBan);                    
router.get("/phongban/:mapb/nhanvien", nhanvienController.getNhanVienByPB);    

// --- CÔNG TRÌNH & PHÂN CÔNG ---
router.get("/congtrinh", nhanvienController.getAllCongTrinh); 
router.post("/cong", nhanvienController.phanCong);            

// --- THỐNG KÊ ---
router.get("/thongke/nhanvien/:manv/ngaycong", nhanvienController.getThongKeNgayCong);

export default router;
