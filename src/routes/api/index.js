// API路由入口
const express = require("express");
const router = express.Router();

// 导入各个模块的路由
const authRoutes = require("./auth");

// 注册路由
router.use("/auth", authRoutes);

// API健康检查
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API服务运行正常",
    timestamp: new Date().toISOString(),
  });
});

module.exports = router;
