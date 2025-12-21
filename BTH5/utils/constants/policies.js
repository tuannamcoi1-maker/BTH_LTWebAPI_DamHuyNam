// utils/constants/policies.js

export const ROLES = {
  ADMIN: 'admin',
  USER: 'user'
};

export const POLICIES = {

  // --- QUYỀN SINH VIÊN (Bài 1 & 2) ---
  
  // Yêu cầu: "Admin, User có quyền lấy toàn bộ"
  SINHVIEN_VIEW_ALL: [ROLES.ADMIN, ROLES.USER], 
  
  // Yêu cầu: "Tất cả người dùng được phép lấy thông tin theo mã" 
  // (Giả sử cần login mới được xem, nếu public thì không cần middleware)
  SINHVIEN_VIEW_DETAIL: [ROLES.ADMIN, ROLES.USER], 
  SINHVIEN_CREATE: [ROLES.ADMIN, ROLES.USER],
  SINHVIEN_UPDATE: [ROLES.ADMIN],
  SINHVIEN_DELETE: [ROLES.ADMIN],

  // --- BÀI 3: NHÂN VIÊN ---
  NV_VIEW_ALL: [ROLES.ADMIN, ROLES.USER],
  NV_VIEW_DETAIL: [ROLES.ADMIN, ROLES.USER], 
  NV_CREATE: [ROLES.ADMIN, ROLES.USER],
  NV_UPDATE: [ROLES.ADMIN],
  NV_DELETE: [ROLES.ADMIN],

  // --- BÀI 4: SÁCH ---
  SACH_VIEW_ALL: [ROLES.ADMIN, ROLES.USER],
  SACH_VIEW_DETAIL: [ROLES.ADMIN, ROLES.USER],
  SACH_CREATE: [ROLES.ADMIN, ROLES.USER],
  SACH_UPDATE: [ROLES.ADMIN],
  SACH_DELETE: [ROLES.ADMIN],

  // --- BÀI 5: DỰ ÁN ---
  DUAN_VIEW_ALL: [ROLES.ADMIN, ROLES.USER],
  DUAN_VIEW_DETAIL: [ROLES.ADMIN, ROLES.USER],
  DUAN_CREATE: [ROLES.ADMIN, ROLES.USER],
  DUAN_UPDATE: [ROLES.ADMIN],
  DUAN_DELETE: [ROLES.ADMIN],
};