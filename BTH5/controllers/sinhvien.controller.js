// controllers/sinhvien.controller.js
import { sinhVienService } from "../services/sinhvien.service.js";

export const sinhVienController = {
  getAll: async (req, res) => {
    try {
      const data = await sinhVienService.getAll();
      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  getById: async (req, res) => {
    try {
      const { id } = req.params;
      const data = await sinhVienService.getById(id);
      if (!data) return res.status(404).json({ message: "Không tìm thấy sinh viên" });
      return res.status(200).json(data);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  create: async (req, res) => {
    try {
      const result = await sinhVienService.create(req.body);
      return res.status(201).json(result);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  update: async (req, res) => {
    try {
      const { id } = req.params;
      const result = await sinhVienService.update(id, req.body);
      return res.status(200).json(result);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    try {
      const { id } = req.params;
      await sinhVienService.delete(id);
      return res.status(200).json({ message: "Xóa thành công" });
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  },
};