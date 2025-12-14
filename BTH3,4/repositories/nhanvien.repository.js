import { pool } from "../config/database.js";
import { logger } from "../config/logger.js"; // Import Logger

export const nhanVienRepository = {
  getAll: async () => {
    logger.info("Repo: Đang truy vấn danh sách nhân viên");
    const sql = `SELECT NV.*, PB.TENPB FROM NhanVien NV JOIN PhongBan PB ON NV.MAPB = PB.MAPB`;
    const [rows] = await pool.query(sql);
    return rows;
  },

  getById: async (manv) => {
    logger.info(`Repo: Đang tìm nhân viên ID ${manv}`);
    const sql = `SELECT NV.*, PB.TENPB FROM NhanVien NV JOIN PhongBan PB ON NV.MAPB = PB.MAPB WHERE NV.MANV = ?`;
    const [rows] = await pool.query(sql, [manv]);
    return rows[0];
  },

  create: async (data) => {
    logger.info(`Repo: Đang insert nhân viên ${data.HOTEN}`);
    const sql = `INSERT INTO NhanVien (MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB) VALUES (?, ?, ?, ?, ?, ?)`;
    await pool.query(sql, [data.MANV, data.HOTEN, data.NGAYSINH, data.PHAI, data.DIACHI, data.MAPB]);
    return data;
  },

  update: async (manv, data) => {
    logger.info(`Repo: Đang update nhân viên ID ${manv}`);
    const sql = `UPDATE NhanVien SET HOTEN=?, NGAYSINH=?, PHAI=?, DIACHI=?, MAPB=? WHERE MANV=?`;
    await pool.query(sql, [data.HOTEN, data.NGAYSINH, data.PHAI, data.DIACHI, data.MAPB, manv]);
    return { MANV: manv, ...data };
  },

  delete: async (manv) => {
    logger.info(`Repo: Đang xóa nhân viên ID ${manv} và dữ liệu công liên quan`);
    await pool.query("DELETE FROM Cong WHERE MANV = ?", [manv]);
    await pool.query("DELETE FROM NhanVien WHERE MANV = ?", [manv]);
    return true;
  },

  getByPhongBan: async (mapb) => {
    logger.info(`Repo: Lấy nhân viên thuộc phòng ban ${mapb}`);
    const sql = `SELECT * FROM NhanVien WHERE MAPB = ?`;
    const [rows] = await pool.query(sql, [mapb]);
    return rows;
  },

  getNgayCong: async (manv) => {
    logger.info(`Repo: Tính tổng ngày công nhân viên ${manv}`);
    const sql = `
      SELECT NV.HOTEN, SUM(C.SLNGAYCONG) AS TONG_NGAY_CONG
      FROM NhanVien NV JOIN Cong C ON NV.MANV = C.MANV
      WHERE NV.MANV = ? GROUP BY NV.MANV, NV.HOTEN
    `;
    const [rows] = await pool.query(sql, [manv]);
    return rows[0] || { message: "Chưa có công trình nào", TONG_NGAY_CONG: 0 };
  }
};