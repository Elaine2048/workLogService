// 应用入口文件
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const appConfig = require("./src/config/app");
const apiRoutes = require("./src/routes/api");
const {
  errorHandler,
  notFoundHandler,
} = require("./src/middleware/errorHandler");

const app = express();

// 中间件
app.use(
  cors({
    origin: appConfig.corsOrigin,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use("/api", apiRoutes);

// 根路径
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "工作日志服务API",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      auth: "/api/auth",
    },
  });
});

// 404处理
app.use(notFoundHandler);

// 错误处理
app.use(errorHandler);

module.exports = app;
