import { register, login } from "../services/auth.service.js";

export async function registerUser(req, res) {
  try {
    await register(req.body);
    res.status(201).json({ message: "Register successful" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export async function loginUser(req, res) {
  try {
    const result = await login(req.body);

    if (!result) {
      return res.status(401).json({ message: "Sai thông tin đăng nhập (Invalid credentials)" });
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}