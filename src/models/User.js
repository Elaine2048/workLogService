// 用户模型
class User {
  constructor(id, username, password, name, email, role = "user") {
    this.id = id;
    this.username = username;
    this.password = password;
    this.name = name;
    this.email = email;
    this.role = role;
    this.createdAt = new Date();
    this.updatedAt = new Date();
  }

  // 获取用户信息（不包含密码）
  toJSON() {
    const { password, ...userInfo } = this;
    return userInfo;
  }

  // 验证密码
  validatePassword(password) {
    return this.password === password;
  }

  // 更新用户信息
  update(updateData) {
    Object.keys(updateData).forEach((key) => {
      if (key !== "id" && this.hasOwnProperty(key)) {
        this[key] = updateData[key];
      }
    });
    this.updatedAt = new Date();
  }
}

// 模拟用户数据存储
class UserRepository {
  constructor() {
    this.users = [
      new User("1", "admin", "123456", "管理员", "admin@example.com", "admin"),
      new User("2", "user", "password", "普通用户", "user@example.com", "user"),
    ];
  }

  // 根据用户名查找用户
  findByUsername(username) {
    return this.users.find((user) => user.username === username);
  }

  // 根据ID查找用户
  findById(id) {
    return this.users.find((user) => user.id === id);
  }

  // 创建新用户
  create(userData) {
    const id = (this.users.length + 1).toString();
    const user = new User(id, ...userData);
    this.users.push(user);
    return user;
  }

  // 更新用户
  update(id, updateData) {
    const user = this.findById(id);
    if (user) {
      user.update(updateData);
      return user;
    }
    return null;
  }

  // 删除用户
  delete(id) {
    const index = this.users.findIndex((user) => user.id === id);
    if (index !== -1) {
      return this.users.splice(index, 1)[0];
    }
    return null;
  }

  // 获取所有用户
  findAll() {
    return this.users;
  }
}

module.exports = { User, UserRepository };
