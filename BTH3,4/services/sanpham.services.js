import { sanphamRepository } from "../repositories/sanpham.repositories.js";

export const sanphamService = {
  getAll: async () => await sanphamRepository.getAll(),

  getById: async (ma) => await sanphamRepository.getById(ma),

  getAllDanhMuc: async () => await sanphamRepository.getAllDanhMuc(),

  getByDanhMuc: async (maDanhMuc) => await sanphamRepository.getByDanhMucId(maDanhMuc),

  create: async (data) => {
    // Logic kiểm tra trùng mã sản phẩm có thể đặt ở đây nếu cần
    const existing = await sanphamRepository.getById(data.Ma);
    if (existing) {
      throw new Error(`Sản phẩm với mã ${data.Ma} đã tồn tại.`);
    }
    return await sanphamRepository.create(data);
  },

  update: async (ma, data) => {
    const existing = await sanphamRepository.getById(ma);
    if (!existing) {
      throw new Error("Sản phẩm không tồn tại để cập nhật.");
    }
    return await sanphamRepository.update(ma, data);
  },

  delete: async (ma) => await sanphamRepository.delete(ma),

  search: async (keyword) => await sanphamRepository.searchByName(keyword),

  paginate: async (page, size, sort) => {
    const limit = parseInt(size) || 10;
    const p = parseInt(page) || 1;
    const offset = (p - 1) * limit;
    
    let sortField = 'DonGia';
    let sortOrder = 'ASC';
    if (sort) {
      [sortField, sortOrder] = sort.split(',');
    }
    
    return await sanphamRepository.paginateAndSort(limit, offset, sortField, sortOrder);
  },

  getStats: async () => await sanphamRepository.getStatsByCategory()
};