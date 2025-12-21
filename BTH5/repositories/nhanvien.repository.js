import { pool } from "../config/database.js";

export const nhanVienRepository = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM NhanVien");
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM NhanVien WHERE MANV = ?", [id]);
    return rows[0];
  },
  create: async (data) => {
    const { MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB } = data;
    await pool.query(
      "INSERT INTO NhanVien (MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB) VALUES (?, ?, ?, ?, ?, ?)",
      [MANV, HOTEN, NGAYSINH, PHAI, DIACHI, MAPB]
    );
    return data;
  },
  update: async (id, data) => {
    const { HOTEN, NGAYSINH, PHAI, DIACHI, MAPB } = data;
    await pool.query(
      "UPDATE NhanVien SET HOTEN=?, NGAYSINH=?, PHAI=?, DIACHI=?, MAPB=? WHERE MANV=?",
      [HOTEN, NGAYSINH, PHAI, DIACHI, MAPB, id]
    );
    return { MANV: id, ...data };
  },
  delete: async (id) => {
    // Xóa khóa ngoại ở bảng Cong trước
    await pool.query("DELETE FROM Cong WHERE MANV = ?", [id]);
    // Xóa nhân viên
    await pool.query("DELETE FROM NhanVien WHERE MANV = ?", [id]);
    return true;
  }
};