/**
 * 默认配置
 * @author yupi
 */
module.exports = {
  // Session 签名秘钥（仅本地使用），线上请在 config.prod.js 中配置或设置环境变量 SESSION_SECRET
  sessionSecret: "yupi",
  redisConfig: {
    host: "localhost",
    port: "6379",
    password: "123456",
    db: 2,
  },
  // MySQL 配置
  dbConfig: {
    database: "yuindex",
    username: "root",
    password: "123456",
    host: "localhost",
    port: 3306,
  },
  // 百度翻译配置，自行申请免费版即可（https://fanyi-api.baidu.com/）
  baiduFanYiConfig: {
    appid: "",
    key: "",
  },
};
