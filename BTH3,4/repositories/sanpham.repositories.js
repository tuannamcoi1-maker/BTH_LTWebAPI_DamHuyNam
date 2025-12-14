import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const sanphamRepository = {
  getAll: async () => {
    const sql = `
      SELECT sp.Ma, sp.Ten, sp.DonGia, sp.MaDanhMuc, dm.TenDanhMuc 
      FROM SanPham sp 
      LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
    `;
    const [rows] = await pool.query(sql);
    return rows;
  },

  getById: async (ma) => {
    const sql = `
      SELECT sp.Ma, sp.Ten, sp.DonGia, sp.MaDanhMuc, dm.TenDanhMuc 
      FROM SanPham sp 
      LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
      WHERE sp.Ma = ?
    `;
    const [rows] = await pool.query(sql, [ma]);
    return rows[0];
  },

  getAllDanhMuc: async () => {
    const [rows] = await pool.query("SELECT * FROM DanhMuc");
    return rows;
  },

  getByDanhMucId: async (maDanhMuc) => {
    const sql = `SELECT * FROM SanPham WHERE MaDanhMuc = ?`;
    const [rows] = await pool.query(sql, [maDanhMuc]);
    return rows;
  },

  create: async (data) => {
    const sql = `INSERT INTO SanPham (Ma, Ten, DonGia, MaDanhMuc) VALUES (?, ?, ?, ?)`;
    // Log query để kiểm soát
    logger.info(`Executing Insert: ${data.Ten}`); 
    await pool.query(sql, [data.Ma, data.Ten, data.DonGia, data.MaDanhMuc]);
    return data;
  },

  update: async (ma, data) => {
    // Xây dựng câu query động để chỉ update trường được gửi lên
    // Tuy nhiên, để đơn giản theo bài của bạn:
    const sql = `UPDATE SanPham SET Ten = ?, DonGia = ?, MaDanhMuc = ? WHERE Ma = ?`;
    await pool.query(sql, [data.Ten, data.DonGia, data.MaDanhMuc, ma]);
    return { Ma: ma, ...data };
  },

  delete: async (ma) => {
    const sql = `DELETE FROM SanPham WHERE Ma = ?`;
    await pool.query(sql, [ma]);
    return true;
  },

  searchByName: async (keyword) => {
    const sql = `
      SELECT sp.*, dm.TenDanhMuc 
      FROM SanPham sp
      LEFT JOIN DanhMuc dm ON sp.MaDanhMuc = dm.MaDanhMuc
      WHERE sp.Ten LIKE ?
    `;
    const [rows] = await pool.query(sql, [`%${keyword}%`]);
    return rows;
  },

  paginateAndSort: async (limit, offset, sortField, sortOrder) => {
    const allowedSorts = ['DonGia', 'Ten', 'Ma'];
    const field = allowedSorts.includes(sortField) ? sortField : 'DonGia';
    const order = sortOrder.toUpperCase() === 'DESC' ? 'DESC' : 'ASC';

    const sql = `SELECT * FROM SanPham ORDER BY ${field} ${order} LIMIT ? OFFSET ?`;
    const [rows] = await pool.query(sql, [limit, offset]);
    return rows;
  },

  getStatsByCategory: async () => {
    const sql = `
      SELECT dm.MaDanhMuc, dm.TenDanhMuc, COUNT(sp.Ma) as SoLuongSanPham
      FROM DanhMuc dm
      LEFT JOIN SanPham sp ON dm.MaDanhMuc = sp.MaDanhMuc
      GROUP BY dm.MaDanhMuc, dm.TenDanhMuc
    `;
    const [rows] = await pool.query(sql);
    return rows;
  }
};