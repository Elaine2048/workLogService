// 认证路由
const express = require("express");
const router = express.Router();
const {
  login,
  getCurrentUser,
  logout,
} = require("../../controllers/api/authController");
const { authenticateToken } = require("../../middleware/auth");

// 登录
router.post("/login", login);

// 获取当前用户信息（需要认证）
router.get("/me", authenticateToken, getCurrentUser);

// 登出（需要认证）
router.post("/logout", authenticateToken, logout);

module.exports = router;
