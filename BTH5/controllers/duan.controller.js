import { duanRepository } from "../repositories/duan.repository.js";

export const duanController = {
  getAll: async (req, res) => {
    try {
      const result = await duanRepository.getAll();
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  getById: async (req, res) => {
    try {
      const result = await duanRepository.getById(req.params.id);
      if(!result) return res.status(404).json({message: "Not found"});
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  create: async (req, res) => {
    try {
      await duanRepository.create(req.body);
      res.status(201).json({ message: "Thêm dự án thành công", data: req.body });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  update: async (req, res) => {
    try {
      await duanRepository.update(req.params.id, req.body);
      res.json({ message: "Cập nhật dự án thành công" });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  delete: async (req, res) => {
    try {
      await duanRepository.delete(req.params.id);
      res.json({ message: "Xóa dự án thành công" });
    } catch (err) { res.status(400).json({ message: err.message }); }
  }
};