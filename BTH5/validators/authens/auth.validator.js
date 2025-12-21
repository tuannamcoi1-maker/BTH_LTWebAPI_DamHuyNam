import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().min(3, "Username phải từ 3 ký tự trở lên"),
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(6, "Mật khẩu phải từ 6 ký tự"),
  phone: z.string().optional(),
  role: z.enum(["User", "Admin", "user", "admin"]).default("user"),
});

// --- PHẦN QUAN TRỌNG: LOGIN SCHEMA ---
export const loginSchema = z.object({
  username: z.string().optional(), // Có thể không gửi
  email: z.string().email().optional(), // Có thể không gửi
  password: z.string().min(1, "Vui lòng nhập mật khẩu"),
}).refine((data) => data.username || data.email, {
  // Logic: Nếu cả username VÀ email đều thiếu -> Báo lỗi
  message: "Bạn phải nhập Username hoặc Email để đăng nhập",
  path: ["username"], // Gán lỗi vào trường username để hiển thị
});