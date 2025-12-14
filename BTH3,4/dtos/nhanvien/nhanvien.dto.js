import { z } from "zod";

// DTO cho API Thêm mới Nhân viên (POST)
export const CreateNhanVienDto = z.object({
  MANV: z.number({ required_error: "Mã nhân viên (MANV) là bắt buộc" })
         .int().positive(),
  
  HOTEN: z.string({ required_error: "Họ tên là bắt buộc" })
          .min(1, "Họ tên không được để trống")
          .max(100, "Họ tên không được quá 100 ký tự"),
  
  // Kiểm tra định dạng ngày YYYY-MM-DD
  NGAYSINH: z.string({ required_error: "Ngày sinh là bắt buộc" })
             .regex(/^\d{4}-\d{2}-\d{2}$/, "Ngày sinh phải theo định dạng YYYY-MM-DD"),
  
  PHAI: z.enum(["Nam", "Nu"], { 
    errorMap: () => ({ message: "Phái phải là 'Nam' hoặc 'Nu'" }) 
  }),
  
  DIACHI: z.string().optional(), // Có thể không nhập cũng được
  
  MAPB: z.number({ required_error: "Mã phòng ban là bắt buộc" })
});

// DTO cho API Cập nhật Nhân viên (PUT)
// .partial() biến tất cả các trường thành optional (có thể gửi 1 trường để sửa cũng được)
// .omit() loại bỏ trường MANV vì ID thường không cho sửa
export const UpdateNhanVienDto = CreateNhanVienDto.omit({ MANV: true }).partial();