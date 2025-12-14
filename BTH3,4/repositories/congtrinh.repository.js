import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const congTrinhRepository = {
  getAll: async () => {
    logger.info("Repo: Lấy danh sách công trình");
    const [rows] = await pool.query("SELECT * FROM CongTrinh");
    return rows;
  },

  phanCong: async (data) => {
    logger.info(`Repo: Insert bảng Cong (NV: ${data.MANV}, CT: ${data.MACT})`);
    const sql = `INSERT INTO Cong (MANV, MACT, SLNGAYCONG) VALUES (?, ?, ?)`;
    await pool.query(sql, [data.MANV, data.MACT, data.SLNGAYCONG]);
    return data;
  }
};