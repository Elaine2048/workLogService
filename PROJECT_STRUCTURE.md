# 项目结构说明

## 📁 目录结构

```
worklogservice/
├── 📄 app.js                    # 应用主文件
├── 📄 index.js                  # 服务器启动文件
├── 📄 package.json              # 项目配置
├── 📄 README.md                 # 项目说明
├── 📄 PROJECT_STRUCTURE.md      # 项目结构说明
└── 📁 src/                      # 源代码目录
    ├── 📁 config/               # 配置文件
    │   ├── 📄 app.js            # 应用配置
    │   └── 📄 database.js       # 数据库配置
    ├── 📁 controllers/          # 控制器
    │   └── 📁 api/              # API控制器
    │       └── 📄 authController.js  # 认证控制器
    ├── 📁 middleware/           # 中间件
    │   ├── 📁 auth/             # 认证中间件
    │   │   └── 📄 auth.js       # 认证相关中间件
    │   └── 📄 errorHandler.js   # 错误处理中间件
    ├── 📁 models/               # 数据模型
    │   └── 📄 User.js          # 用户模型
    ├── 📁 routes/               # 路由
    │   └── 📁 api/              # API路由
    │       ├── 📄 index.js      # API路由入口
    │       └── 📄 auth.js       # 认证路由
    └── 📁 utils/                # 工具函数
        └── 📄 response.js       # 响应工具
```

## 🏗️ 架构设计

### 1. 分层架构

- **Controller 层**: 处理 HTTP 请求和响应
- **Model 层**: 数据模型和业务逻辑
- **Route 层**: 路由定义和中间件配置
- **Middleware 层**: 通用中间件（认证、错误处理等）

### 2. 模块化设计

- **认证模块**: 用户登录、权限验证
- **配置模块**: 应用配置、数据库配置
- **工具模块**: 通用工具函数

## 📋 各模块说明

### 🔧 配置模块 (config/)

- `app.js`: 应用配置（端口、JWT、分页等）
- `database.js`: 数据库配置（开发/生产/测试环境）

### 🎮 控制器 (controllers/)

- `authController.js`: 认证相关控制器
  - `login()`: 用户登录
  - `getCurrentUser()`: 获取当前用户信息
  - `logout()`: 用户登出

### 🛡️ 中间件 (middleware/)

- `auth.js`: 认证中间件
  - `authenticateToken()`: Token 验证
  - `requireRole()`: 角色权限验证
- `errorHandler.js`: 错误处理中间件

### 📊 模型 (models/)

- `User.js`: 用户模型
  - 用户数据结构和验证
  - 用户仓库模式（Repository Pattern）

### 🛣️ 路由 (routes/)

- `api/index.js`: API 路由入口
- `api/auth.js`: 认证路由
  - `POST /api/auth/login`: 登录
  - `GET /api/auth/me`: 获取当前用户
  - `POST /api/auth/logout`: 登出

### 🔧 工具 (utils/)

- `response.js`: 统一响应格式工具

## 🚀 扩展指南

### 添加新模块

1. 在 `src/controllers/api/` 创建新的控制器
2. 在 `src/routes/api/` 创建新的路由
3. 在 `src/models/` 创建新的模型
4. 在 `src/routes/api/index.js` 注册新路由

### 示例：添加工作日志模块

```javascript
// src/controllers/api/worklogController.js
// src/routes/api/worklog.js
// src/models/Worklog.js
```

### 添加新的中间件

1. 在 `src/middleware/` 创建新的中间件
2. 在需要的地方引入使用

## 🔐 安全特性

- **Token 认证**: 简单的 token 验证机制
- **角色权限**: 支持不同用户角色
- **密码保护**: 返回数据中不包含密码
- **错误处理**: 统一的错误响应格式

## 📡 API 接口

### 认证接口

- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户信息
- `POST /api/auth/logout` - 用户登出

### 系统接口

- `GET /api/health` - 健康检查
- `GET /` - 根路径信息

## 🎯 开发优势

1. **模块化**: 代码组织清晰，易于维护
2. **可扩展**: 易于添加新功能模块
3. **可测试**: 分层架构便于单元测试
4. **可配置**: 环境配置分离，支持多环境部署
5. **标准化**: 统一的响应格式和错误处理
