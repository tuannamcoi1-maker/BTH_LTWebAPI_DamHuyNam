import { sanphamService } from "../services/sanpham.services.js";
import { logger } from "../config/logger.js";
import { validateCreateSanPham } from "../validators/sanphams/create-sanpham.validators.js";
import { validateUpdateSanPham } from "../validators/sanphams/update-sanpham.validators.js";
import { z } from "zod";

export const sanphamController = {
  getAll: async (req, res) => {
    if (req.query.page || req.query.sort) {
        return sanphamController.getPaging(req, res);
    }
    try {
      const data = await sanphamService.getAll();
      res.json(data);
    } catch (err) {
      logger.error(`Error in getAll: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  getDetail: async (req, res) => {
    try {
      const data = await sanphamService.getById(req.params.ma);
      if (!data) return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
      res.json(data);
    } catch (err) {
      logger.error(`Error in getDetail: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  getAllDanhMuc: async (req, res) => {
    try {
      const data = await sanphamService.getAllDanhMuc();
      res.json(data);
    } catch (err) {
      logger.error(`Error in getAllDanhMuc: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  getByDanhMuc: async (req, res) => {
    try {
      const data = await sanphamService.getByDanhMuc(req.params.maDanhMuc);
      res.json(data);
    } catch (err) {
      logger.error(`Error in getByDanhMuc: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  create: async (req, res) => {
    try {
      // 1. Validate dữ liệu đầu vào bằng Zod
      const validatedData = validateCreateSanPham(req.body);
      
      // 2. Gọi service
      const newItem = await sanphamService.create(validatedData);
      
      logger.info(`Tạo sản phẩm mới thành công: ID ${newItem.Ma}`);
      res.status(201).json(newItem);
    } catch (err) {
      // Bắt lỗi Validation
      if (err instanceof z.ZodError) {
        return res.status(400).json({ errors: err.errors });
      }
      logger.error(`Error in create: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const validatedData = validateUpdateSanPham(req.body);
      const updatedItem = await sanphamService.update(req.params.ma, validatedData);
      
      logger.info(`Cập nhật sản phẩm thành công: ID ${req.params.ma}`);
      res.json(updatedItem);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({ errors: err.errors });
      }
      logger.error(`Error in update: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  delete: async (req, res) => {
    try {
      await sanphamService.delete(req.params.ma);
      logger.warn(`Đã xóa sản phẩm: ID ${req.params.ma}`);
      res.json({ message: "Xóa thành công" });
    } catch (err) {
      logger.error(`Error in delete: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  search: async (req, res) => {
    try {
      const { ten } = req.query;
      const data = await sanphamService.search(ten);
      res.json(data);
    } catch (err) {
      logger.error(`Error in search: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  getPaging: async (req, res) => {
    try {
      const { page, size, sort } = req.query;
      const data = await sanphamService.paginate(page, size, sort);
      res.json(data);
    } catch (err) {
      logger.error(`Error in paging: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  },

  getStats: async (req, res) => {
    try {
      const data = await sanphamService.getStats();
      res.json(data);
    } catch (err) {
      logger.error(`Error in stats: ${err.message}`);
      res.status(500).json({ message: err.message });
    }
  }
};