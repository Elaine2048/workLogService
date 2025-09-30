// 响应工具函数
class ResponseHelper {
  // 成功响应
  static success(res, data = null, message = "操作成功", statusCode = 200) {
    return res.status(statusCode).json({
      success: true,
      data,
      message,
    });
  }

  // 错误响应
  static error(res, error = "操作失败", statusCode = 400) {
    return res.status(statusCode).json({
      success: false,
      error,
    });
  }

  // 服务器错误响应
  static serverError(res, error = "服务器内部错误") {
    return res.status(500).json({
      success: false,
      error,
    });
  }

  // 未授权响应
  static unauthorized(res, error = "未授权访问") {
    return res.status(401).json({
      success: false,
      error,
    });
  }

  // 禁止访问响应
  static forbidden(res, error = "权限不足") {
    return res.status(403).json({
      success: false,
      error,
    });
  }

  // 未找到响应
  static notFound(res, error = "资源不存在") {
    return res.status(404).json({
      success: false,
      error,
    });
  }
}

module.exports = ResponseHelper;
