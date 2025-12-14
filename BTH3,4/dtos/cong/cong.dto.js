import { z } from "zod";

export const PhanCongDto = z.object({
  MANV: z.number({ required_error: "Mã nhân viên là bắt buộc" }),
  MACT: z.number({ required_error: "Mã công trình là bắt buộc" }),
  SLNGAYCONG: z.number({ required_error: "Số lượng ngày công là bắt buộc" })
               .int()
               .positive("Số ngày công phải lớn hơn 0")
});