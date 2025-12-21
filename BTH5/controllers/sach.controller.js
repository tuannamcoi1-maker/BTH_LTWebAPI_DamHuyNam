import { sachRepository } from "../repositories/sach.repository.js";

export const sachController = {
  getAll: async (req, res) => {
    try {
      const result = await sachRepository.getAll();
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  getById: async (req, res) => {
    try {
      const result = await sachRepository.getById(req.params.id);
      if(!result) return res.status(404).json({message: "Not found"});
      res.json(result);
    } catch (err) { res.status(500).json({ message: err.message }); }
  },
  create: async (req, res) => {
    try {
      await sachRepository.create(req.body);
      res.status(201).json({ message: "Thêm sách thành công", data: req.body });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  update: async (req, res) => {
    try {
      await sachRepository.update(req.params.id, req.body);
      res.json({ message: "Cập nhật sách thành công" });
    } catch (err) { res.status(400).json({ message: err.message }); }
  },
  delete: async (req, res) => {
    try {
      await sachRepository.delete(req.params.id);
      res.json({ message: "Xóa sách thành công" });
    } catch (err) { res.status(400).json({ message: err.message }); }
  }
};