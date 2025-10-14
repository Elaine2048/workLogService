// 服务器启动文件
const app = require("./app");
const appConfig = require("./src/config/app");

const PORT = appConfig.port;

// 启动服务器
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 工作日志服务已启动`);
  console.log(`📡 服务地址: http://localhost:${PORT}`);
  console.log(`🔍 健康检查: http://localhost:${PORT}/api/health`);
  console.log(`🔐 认证接口: http://localhost:${PORT}/api/auth`);
  console.log(`👤 测试账号: admin/123456 或 user/password`);
  console.log(`📁 项目结构已优化，支持模块化开发`);
});
