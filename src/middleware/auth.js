// 认证中间件
const { UserRepository } = require("../models/User");

const userRepository = new UserRepository();

// 验证token中间件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({
      success: false,
      error: "访问令牌缺失",
    });
  }

  try {
    // 简单的token验证（实际项目中应使用JWT）
    const tokenParts = token.split("_");
    if (tokenParts.length !== 3 || tokenParts[0] !== "token") {
      throw new Error("无效的token格式");
    }

    const userId = tokenParts[1];
    const user = userRepository.findById(userId);

    if (!user) {
      return res.status(401).json({
        success: false,
        error: "用户不存在",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(403).json({
      success: false,
      error: "无效的访问令牌",
    });
  }
};

// 角色验证中间件
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: "用户未认证",
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: "权限不足",
      });
    }

    next();
  };
};

module.exports = {
  authenticateToken,
  requireRole,
};
