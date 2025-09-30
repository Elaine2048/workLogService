/*
 * @Author: lilan07 lilan07@baidu.com
 * @Date: 2025-09-30 15:04:58
 * @LastEditors: lilan07 lilan07@baidu.com
 * @LastEditTime: 2025-09-30 15:37:32
 * @FilePath: /private/worklogservice/src/config/database.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// 数据库配置
const config = {
  development: {
    // 开发环境配置
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || "worklog_dev",
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
  },
  production: {
    // 生产环境配置
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
  test: {
    // 测试环境配置
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || "worklog_test",
    username: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "password",
  },
};

module.exports = config[process.env.NODE_ENV || "development"];
