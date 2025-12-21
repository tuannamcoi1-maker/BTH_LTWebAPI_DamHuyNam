import { pool } from "../config/database.js";
import { logger } from "../config/logger.js";

export const userRepository = {

  // 1. Lấy theo Email
  getByEmail: async (email) => {
    logger.info(`Repository: Fetching user by email ${email}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM Users WHERE email = ?",
        [email]
      );
      return rows[0];
    } catch (err) {
      logger.error("Repository Error: getByEmail failed", err);
      throw err;
    }
  },

  // 2. Lấy theo Username (Dùng để login hoặc check trùng)
  getByUsername: async (username) => {
    logger.info(`Repository: Fetching user by username ${username}`);
    try {
      const db = await pool;
      const [rows] = await db.query(
        "SELECT * FROM Users WHERE username = ?",
        [username]
      );
      return rows[0];
    } catch (err) {
      logger.error("Repository Error: getByUsername failed", err);
      throw err;
    }
  },

  // 3. Tạo User mới (Register)
  createUser: async (user) => {
    logger.info(`Repository: Creating user ${user.username}`);
    try {
      const db = await pool;
      await db.query(
        `
        INSERT INTO Users (username, password, email, phone, role) 
        VALUES (?, ?, ?, ?, ?)
        `,
        [user.username, user.password, user.email, user.phone, user.role] 
      );
      // Trả về chính user đã tạo (không có ID vì bảng không có ID)
      return user;
    } catch (err) {
      logger.error("Repository Error: create failed", err);
      throw err;
    }
  },
  
  // 4. Lấy tất cả
  getAll: async () => {
    logger.info("Repository: Fetching all users");
    try {
      const db = await pool;
      const [rows] = await db.query("SELECT * FROM Users");
      return rows;
    } catch (err) {
      logger.error("Repository Error: getAll failed", err);
      throw err;
    }
  },

  // 5. Cập nhật User (Tìm theo Username vì không có ID)
  // Lưu ý: Param đầu tiên đổi từ id thành username
  update: async (currentUsername, { email, phone, role }) => { 
    logger.info(`Repository: Updating user ${currentUsername}`);
    try {
      const db = await pool;
      await db.query(
        "UPDATE Users SET email = ?, phone = ?, role = ? WHERE username = ?", 
        [email, phone, role, currentUsername]
      );
      return { username: currentUsername, email, phone, role };
    } catch (err) {
      logger.error(`Repository Error: update failed for user ${currentUsername}`, err);
      throw err;
    }
  },

  // 6. Xóa User (Tìm theo Username vì không có ID)
  delete: async (username) => {
    logger.info(`Repository: Deleting user ${username}`);
    try {
      const db = await pool;
      await db.query("DELETE FROM Users WHERE username = ?", [username]);
      return true;
    } catch (err) {
      logger.error(`Repository Error: delete failed for user ${username}`, err);
      throw err;
    }
  },
};