import { nhanVienRepository } from "../repositories/nhanvien.repository.js";
import { phongBanRepository } from "../repositories/phongban.repository.js";
import { congTrinhRepository } from "../repositories/congtrinh.repository.js";
import { logger } from "../config/logger.js"; 

// Đổi tên biến export từ mainService -> nhanvienService
export const nhanvienService = {
  // --- NHÂN VIÊN ---
  getAllNhanVien: async () => {
    logger.info("Service: Gọi getAllNhanVien");
    return await nhanVienRepository.getAll();
  },
  
  getNhanVienById: async (id) => {
    logger.info(`Service: Gọi getNhanVienById (${id})`);
    return await nhanVienRepository.getById(id);
  },
  
  createNhanVien: async (data) => {
    logger.info("Service: Xử lý logic tạo nhân viên");
    return await nhanVienRepository.create(data);
  },
  
  updateNhanVien: async (id, data) => {
    logger.info(`Service: Xử lý logic update nhân viên (${id})`);
    return await nhanVienRepository.update(id, data);
  },
  
  deleteNhanVien: async (id) => {
    logger.info(`Service: Xử lý logic xóa nhân viên (${id})`);
    return await nhanVienRepository.delete(id);
  },
  
  getNgayCong: async (id) => {
    logger.info(`Service: Tính toán ngày công (${id})`);
    return await nhanVienRepository.getNgayCong(id);
  },
  
  // --- PHÒNG BAN (Vẫn giữ ở đây hoặc tách ra nếu muốn) ---
  getAllPhongBan: async () => {
    logger.info("Service: Gọi getAllPhongBan");
    return await phongBanRepository.getAll();
  },
  
  getNhanVienByPB: async (mapb) => {
    logger.info(`Service: Gọi getNhanVienByPB (${mapb})`);
    return await nhanVienRepository.getByPhongBan(mapb);
  },

  // --- CÔNG TRÌNH (Vẫn giữ ở đây) ---
  getAllCongTrinh: async () => {
    logger.info("Service: Gọi getAllCongTrinh");
    return await congTrinhRepository.getAll();
  },
  
  phanCong: async (data) => {
    logger.info("Service: Xử lý phân công công trình");
    return await congTrinhRepository.phanCong(data);
  }
};