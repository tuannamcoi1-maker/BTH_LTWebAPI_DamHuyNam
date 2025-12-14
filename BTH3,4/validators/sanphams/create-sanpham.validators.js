import { z } from "zod";

export const createSanPhamSchema = z.object({
  Ma: z.number({ required_error: "Mã sản phẩm là bắt buộc" }),
  Ten: z.string({ required_error: "Tên sản phẩm là bắt buộc" }).max(255),
  DonGia: z.number().int().positive({ message: "Đơn giá phải là số dương" }), 
  MaDanhMuc: z.number({ required_error: "Mã danh mục là bắt buộc" }),
});

export function validateCreateSanPham(data) {
  return createSanPhamSchema.parse(data);
}