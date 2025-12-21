import { nhanVienRepository } from "../repositories/nhanvien.repository.js";

export const nhanVienController = {
  getAll: async (req, res) => {
    try {
      const result = await nhanVienRepository.getAll();
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  getById: async (req, res) => {
    try {
      const result = await nhanVienRepository.getById(req.params.id);
      if(!result) return res.status(404).json({message: "Not found"});
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  create: async (req, res) => {
    try {
      await nhanVienRepository.create(req.body);
      res.status(201).json({ message: "Thêm nhân viên thành công", data: req.body });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  update: async (req, res) => {
    try {
      await nhanVienRepository.update(req.params.id, req.body);
      res.json({ message: "Cập nhật thành công", data: req.body });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  delete: async (req, res) => {
    try {
      await nhanVienRepository.delete(req.params.id);
      res.json({ message: "Xóa thành công" });
    } catch (err) { res.status(400).json({ message: err.message }); }
  }
};