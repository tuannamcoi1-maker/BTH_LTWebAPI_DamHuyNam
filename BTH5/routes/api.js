import { Router } from "express";
import { userController } from "../controllers/user.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import { authenticate } from "../middlewares/auth.middleware.js";
import { nhanVienController } from "../controllers/nhanvien.controller.js";
import { sachController } from "../controllers/sach.controller.js";
import { duanController } from "../controllers/duan.controller.js";
import {
  registerSchema,
  loginSchema,
} from "../validators/authens/auth.validator.js";
import { registerUser, loginUser } from "../controllers/auth.controller.js";
import { POLICIES } from "../utils/constants/policies.js";
import { authorizePolicy } from "../middlewares/policy.middleware.js";
import { sinhVienController } from "../controllers/sinhvien.controller.js";
const router = Router();

// ----------------------- AUTHENTICATION & AUTHORIZATION -------------------------------------
router.post("/register", validate(registerSchema), registerUser);
router.post("/login", validate(loginSchema), loginUser);

// ----------------------- USERS -------------------------------------
// Admin: xem tất cả users
router.get(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_ALL),
  userController.getAll
);

// User hoặc Admin: xem chính mình
router.get(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_VIEW_SELF),
  userController.getById
);

// Tạo user mới (chỉ Admin)
router.post(
  "/users",
  authenticate,
  authorizePolicy(POLICIES.USER_CREATE),
  userController.create
);

// Cập nhật user (Admin hoặc chính mình)
router.put(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_UPDATE),
  userController.update
);

// Xóa user (chỉ Admin)
router.delete(
  "/users/:id",
  authenticate,
  authorizePolicy(POLICIES.USER_DELETE),
  userController.delete
);

// ----------------------- SINH VIEN (BÀI 1 & 2) -------------------------------------

router.get(
  "/sinhviens",
  authenticate, authorizePolicy(POLICIES.SINHVIEN_VIEW_ALL), sinhVienController.getAll
);

router.get(
  "/sinhviens/:id",
  authenticate, authorizePolicy(POLICIES.SINHVIEN_VIEW_DETAIL), sinhVienController.getById
);

router.post(
  "/sinhviens",
  authenticate, authorizePolicy(POLICIES.SINHVIEN_CREATE), sinhVienController.create
);

router.put(
  "/sinhviens/:id",
  authenticate, authorizePolicy(POLICIES.SINHVIEN_UPDATE),sinhVienController.update
);
router.delete(
  "/sinhviens/:id",
  authenticate, authorizePolicy(POLICIES.SINHVIEN_DELETE), sinhVienController.delete
);

// ================= BÀI 3: NHÂN VIÊN =================
router.get("/nhanviens", 
  authenticate, authorizePolicy(POLICIES.NV_VIEW_ALL), nhanVienController.getAll);

router.get("/nhanviens/:id", 
  authenticate, authorizePolicy(POLICIES.NV_VIEW_DETAIL), nhanVienController.getById);

router.post("/nhanviens", 
  authenticate, authorizePolicy(POLICIES.NV_CREATE), nhanVienController.create);

router.put("/nhanviens/:id", 
  authenticate, authorizePolicy(POLICIES.NV_UPDATE), nhanVienController.update);

router.delete("/nhanviens/:id", 
  authenticate, authorizePolicy(POLICIES.NV_DELETE), nhanVienController.delete);

// ================= BÀI 4: SÁCH =================
router.get("/sachs", 
  authenticate, authorizePolicy(POLICIES.SACH_VIEW_ALL), sachController.getAll);

router.get("/sachs/:id", 
  authenticate, authorizePolicy(POLICIES.SACH_VIEW_DETAIL), sachController.getById);

router.post("/sachs", 
  authenticate, authorizePolicy(POLICIES.SACH_CREATE), sachController.create);

router.put("/sachs/:id", 
  authenticate, authorizePolicy(POLICIES.SACH_UPDATE), sachController.update);

router.delete("/sachs/:id", 
  authenticate, authorizePolicy(POLICIES.SACH_DELETE), sachController.delete);

// ================= BÀI 5: DỰ ÁN =================
router.get("/duans", 
  authenticate, authorizePolicy(POLICIES.DUAN_VIEW_ALL), duanController.getAll);

router.get("/duans/:id", 
  authenticate, authorizePolicy(POLICIES.DUAN_VIEW_DETAIL), duanController.getById);

router.post("/duans", 
  authenticate, authorizePolicy(POLICIES.DUAN_CREATE), duanController.create);

router.put("/duans/:id", 
  authenticate, authorizePolicy(POLICIES.DUAN_UPDATE), duanController.update);

router.delete("/duans/:id", 
  authenticate, authorizePolicy(POLICIES.DUAN_DELETE), duanController.delete);

export default router;
