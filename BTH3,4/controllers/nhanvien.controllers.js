
import { nhanvienService } from "../services/nhanvien.services.js"; 
import { logger } from "../config/logger.js";
import { z } from "zod";
import { CreateNhanVienDto, UpdateNhanVienDto } from "../dtos/nhanvien/nhanvien.dto.js";
import { PhanCongDto } from "../dtos/cong/cong.dto.js";

// Đổi tên biến export từ mainController -> nhanvienController
export const nhanvienController = {
  // 1. GET /api/nhanvien
  getAllNhanVien: async (req, res) => {
    try {
      const data = await nhanvienService.getAllNhanVien(); // Gọi nhanvienService
      logger.info(`Controller: Trả về danh sách ${data.length} nhân viên`);
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getAllNhanVien): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 2. GET /api/nhanvien/:manv
  getNhanVienById: async (req, res) => {
    try {
      const data = await nhanvienService.getNhanVienById(req.params.manv);
      if (!data) {
        logger.warn(`Controller: Không tìm thấy NV ID ${req.params.manv}`);
        return res.status(404).json({ message: "Không tìm thấy nhân viên" });
      }
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getNhanVienById): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 3. POST /api/nhanvien
  createNhanVien: async (req, res) => {
    try {
      const validatedData = CreateNhanVienDto.parse(req.body);
      const data = await nhanvienService.createNhanVien(validatedData);
      logger.info(`Controller: Tạo thành công NV ${data.HOTEN}`);
      res.status(201).json(data);
    } catch (err) {
      if (err instanceof z.ZodError) {
        logger.warn("Controller: Lỗi Validation khi tạo NV");
        return res.status(400).json({ errors: err.errors });
      }
      logger.error(" Controller Error (createNhanVien): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 4. PUT /api/nhanvien/:manv
  updateNhanVien: async (req, res) => {
    try {
      const validatedData = UpdateNhanVienDto.parse(req.body);
      if (Object.keys(validatedData).length === 0) {
        logger.warn("Controller: Body rỗng khi update NV");
        return res.status(400).json({ message: "Cần ít nhất một thông tin để cập nhật" });
      }
      const data = await nhanvienService.updateNhanVien(req.params.manv, validatedData);
      logger.info(`Controller: Update thành công NV ${req.params.manv}`);
      res.json({ message: "Cập nhật thành công", data });
    } catch (err) {
      if (err instanceof z.ZodError) return res.status(400).json({ errors: err.errors });
      logger.error(" Controller Error (updateNhanVien): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 5. DELETE /api/nhanvien/:manv
  deleteNhanVien: async (req, res) => {
    try {
      await nhanvienService.deleteNhanVien(req.params.manv);
      logger.info(`Controller: Xóa thành công NV ${req.params.manv}`);
      res.json({ message: "Xóa thành công" });
    } catch (err) {
      logger.error(" Controller Error (deleteNhanVien): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 6. GET /api/phongban
  getAllPhongBan: async (req, res) => {
    try {
      const data = await nhanvienService.getAllPhongBan();
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getAllPhongBan): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 7. GET /api/phongban/:mapb/nhanvien
  getNhanVienByPB: async (req, res) => {
    try {
      const data = await nhanvienService.getNhanVienByPB(req.params.mapb);
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getNhanVienByPB): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 8. GET /api/congtrinh
  getAllCongTrinh: async (req, res) => {
    try {
      const data = await nhanvienService.getAllCongTrinh();
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getAllCongTrinh): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 9. POST /api/cong
  phanCong: async (req, res) => {
    try {
      const validatedData = PhanCongDto.parse(req.body);
      await nhanvienService.phanCong(validatedData);
      logger.info(`Controller: Phân công thành công NV ${validatedData.MANV}`);
      res.status(201).json({ message: "Phân công thành công" });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        logger.warn("Controller: Lỗi trùng lặp phân công");
        return res.status(400).json({ message: "Nhân viên đã được phân công công trình này rồi" });
      }
      if (err instanceof z.ZodError) return res.status(400).json({ errors: err.errors });
      
      logger.error(" Controller Error (phanCong): " + err.message);
      res.status(500).json({ message: err.message });
    }
  },

  // 10. GET /api/thongke/nhanvien/:manv/ngaycong
  getThongKeNgayCong: async (req, res) => {
    try {
      const data = await nhanvienService.getNgayCong(req.params.manv);
      res.json(data);
    } catch (err) {
      logger.error(" Controller Error (getThongKe): " + err.message);
      res.status(500).json({ message: err.message });
    }
  }
};