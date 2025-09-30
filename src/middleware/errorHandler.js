// 错误处理中间件
const ResponseHelper = require("../utils/response");

// 全局错误处理中间件
const errorHandler = (err, req, res, next) => {
  console.error("错误详情:", err);

  // 如果是已知错误
  if (err.name === "ValidationError") {
    return ResponseHelper.error(res, "数据验证失败", 400);
  }

  if (err.name === "UnauthorizedError") {
    return ResponseHelper.unauthorized(res, "未授权访问");
  }

  if (err.name === "ForbiddenError") {
    return ResponseHelper.forbidden(res, "权限不足");
  }

  // 默认服务器错误
  return ResponseHelper.serverError(res, "服务器内部错误");
};

// 404处理中间件
const notFoundHandler = (req, res) => {
  return ResponseHelper.notFound(
    res,
    `接口 ${req.method} ${req.originalUrl} 不存在`
  );
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
