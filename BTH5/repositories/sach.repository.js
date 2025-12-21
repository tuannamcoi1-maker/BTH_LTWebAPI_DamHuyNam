import { pool } from "../config/database.js";

export const sachRepository = {
  getAll: async () => {
    const [rows] = await pool.query("SELECT * FROM Sach");
    return rows;
  },
  getById: async (id) => {
    const [rows] = await pool.query("SELECT * FROM Sach WHERE MASH = ?", [id]);
    return rows[0];
  },
  create: async (data) => {
    const { MASH, TENSACH, TACGIA, NHAXB, NAMXB } = data;
    await pool.query(
      "INSERT INTO Sach (MASH, TENSACH, TACGIA, NHAXB, NAMXB) VALUES (?, ?, ?, ?, ?)",
      [MASH, TENSACH, TACGIA, NHAXB, NAMXB]
    );
    return data;
  },
  update: async (id, data) => {
    const { TENSACH, TACGIA, NHAXB, NAMXB } = data;
    await pool.query(
      "UPDATE Sach SET TENSACH=?, TACGIA=?, NHAXB=?, NAMXB=? WHERE MASH=?",
      [TENSACH, TACGIA, NHAXB, NAMXB, id]
    );
    return { MASH: id, ...data };
  },
  delete: async (id) => {
    // Xóa Dausach trước
    await pool.query("DELETE FROM Dausach WHERE MASH = ?", [id]);
    await pool.query("DELETE FROM Sach WHERE MASH = ?", [id]);
    return true;
  }
};