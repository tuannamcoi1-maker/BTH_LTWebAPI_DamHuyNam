import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userRepository } from "../repositories/user.repository.js";

const SECRET_KEY = process.env.JWT_SECRET || "JWT_SECRET_KEY";

export async function register(dto) {
  // (Giữ nguyên code register của bạn)
  const hashedPassword = bcrypt.hashSync(dto.password, 8);
  return await userRepository.createUser({
    username: dto.username,
    email: dto.email,
    password: hashedPassword,
    phone: dto.phone,
    role: dto.role
  });
}

// --- SỬA HÀM LOGIN ---
export async function login({ email, username, password }) {
  let user = null;

  // LOGIC: Ưu tiên tìm theo Username trước, nếu không có thì tìm theo Email
  if (username) {
    user = await userRepository.getByUsername(username);
  } else if (email) {
    user = await userRepository.getByEmail(email);
  }

  // Nếu tìm cả 2 cách đều không thấy user -> Trả về null
  if (!user) return null;

  // Kiểm tra mật khẩu
  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) return null;

  return {
    token: jwt.sign(
      { id: user.id, role: user.role, username: user.username },
      SECRET_KEY,
      { expiresIn: "1h" }
    ),
    user: { id: user.id, username: user.username, role: user.role }
  };
}