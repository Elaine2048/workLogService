// 认证控制器
const { UserRepository } = require("../../models/User");

const userRepository = new UserRepository();

// 登录
const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // 验证请求参数
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        error: "用户名和密码是必需的",
      });
    }

    // 查找用户
    const user = userRepository.findByUsername(username);

    if (!user || !user.validatePassword(password)) {
      return res.status(401).json({
        success: false,
        error: "用户名或密码错误",
      });
    }

    // 生成token
    const token = `token_${user.id}_${Date.now()}`;

    res.json({
      success: true,
      data: {
        user: user.toJSON(),
        token,
        expiresIn: 24 * 60 * 60 * 1000, // 24小时
      },
      message: "登录成功",
    });
  } catch (error) {
    console.error("登录错误:", error);
    res.status(500).json({
      success: false,
      error: "服务器内部错误",
    });
  }
};

// 获取当前用户信息
const getCurrentUser = async (req, res) => {
  try {
    res.json({
      success: true,
      data: {
        user: req.user.toJSON(),
      },
    });
  } catch (error) {
    console.error("获取用户信息错误:", error);
    res.status(500).json({
      success: false,
      error: "服务器内部错误",
    });
  }
};

// 登出
const logout = async (req, res) => {
  try {
    // 在实际项目中，这里应该将token加入黑名单
    res.json({
      success: true,
      message: "登出成功",
    });
  } catch (error) {
    console.error("登出错误:", error);
    res.status(500).json({
      success: false,
      error: "服务器内部错误",
    });
  }
};

module.exports = {
  login,
  getCurrentUser,
  logout,
};
