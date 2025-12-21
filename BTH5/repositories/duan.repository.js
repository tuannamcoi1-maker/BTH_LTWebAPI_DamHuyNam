import { pool } from "../config/database.js";

export const duanRepository = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM DUAN");
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM DUAN WHERE MaDA = ?", [id]);
    return rows[0];
  },
  create: async (data) => {
    const { MaDA, TenDA, DiadiemDA, MasoDV } = data;
    await pool.query(
      "INSERT INTO DUAN (MaDA, TenDA, DiadiemDA, MasoDV) VALUES (?, ?, ?, ?)",
      [MaDA, TenDA, DiadiemDA, MasoDV]
    );
    return data;
  },
  update: async (id, data) => {
    const { TenDA, DiadiemDA, MasoDV } = data;
    await pool.query(
      "UPDATE DUAN SET TenDA=?, DiadiemDA=?, MasoDV=? WHERE MaDA=?",
      [TenDA, DiadiemDA, MasoDV, id]
    );
    return { MaDA: id, ...data };
  },
  delete: async (id) => {
    // Xóa khóa ngoại NHANVIEN_DUAN trước
    await pool.query("DELETE FROM NHANVIEN_DUAN WHERE MasoDA = ?", [id]);
    // Xóa Dự án
    await pool.query("DELETE FROM DUAN WHERE MaDA = ?", [id]);
    return true;
  }
};