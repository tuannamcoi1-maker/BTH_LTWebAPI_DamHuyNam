import { z } from "zod";

export const updateSanPhamSchema = z.object({
  // Với update, các trường có thể là optional, nhưng ở đây tôi giữ required theo logic của bạn
  Ma: z.number().optional(), 
  Ten: z.string().max(255).optional(),
  DonGia: z.number().int().positive().optional(),
  MaDanhMuc: z.number().optional(),
});

export function validateUpdateSanPham(data) {
  return updateSanPhamSchema.parse(data);
}