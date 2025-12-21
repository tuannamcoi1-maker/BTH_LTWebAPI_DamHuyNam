// services/sinhvien.service.js
import { pool } from "../config/database.js"; 

export const sinhVienService = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM SinhVien");
    return rows;
  },

  getById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM SinhVien WHERE MaSV = ?", [id]);
    return rows[0];
  },

  create: async (data) => {
    const { MaSV, Ten_SV, Gioi_tinh, Dia_chi, Ngay_sinh } = data;
    const sql = `INSERT INTO SinhVien (MaSV, Ten_SV, Gioi_tinh, Dia_chi, Ngay_sinh) VALUES (?, ?, ?, ?, ?)`;
    await pool.query(sql, [MaSV, Ten_SV, Gioi_tinh, Dia_chi, Ngay_sinh]);
    return data;
  },

  update: async (id, data) => {
    const { Ten_SV, Gioi_tinh, Dia_chi, Ngay_sinh } = data;
    const sql = `UPDATE SinhVien SET Ten_SV=?, Gioi_tinh=?, Dia_chi=?, Ngay_sinh=? WHERE MaSV=?`;
    await pool.query(sql, [Ten_SV, Gioi_tinh, Dia_chi, Ngay_sinh, id]);
    return { MaSV: id, ...data };
  },

  delete: async (id) => {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      await connection.query("DELETE FROM BangDiem WHERE MaSV = ?", [id]);
      await connection.query("DELETE FROM SinhVien WHERE MaSV = ?", [id]);
      await connection.commit();
      return { message: "Xóa sinh viên và các dữ liệu liên quan thành công" };
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }
};