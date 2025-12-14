import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const phongBanRepository = {
  getAll: async () => {
    logger.info("Repo: Lấy danh sách phòng ban");
    const [rows] = await pool.query("SELECT * FROM PhongBan");
    return rows;
  }
};