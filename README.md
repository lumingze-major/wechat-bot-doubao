# Wechaty 微信机器人

基于 [Wechaty](https://wechaty.js.org/) 框架开发的微信机器人，支持自动回复、群聊管理、好友管理等功能。

## ✨ 功能特性

- 🤖 **智能回复**: 支持关键词触发的自动回复
- 👥 **群聊管理**: 自动欢迎新成员，@机器人回复
- 🤝 **好友管理**: 自动通过好友申请，发送欢迎消息
- ⚙️ **灵活配置**: 支持环境变量配置，易于定制
- 📱 **多协议支持**: 基于微信网页版协议
- 🔧 **易于扩展**: 模块化设计，方便添加新功能

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm 或 yarn
- 微信账号（建议使用小号）

### 安装步骤

1. **安装依赖**
```bash
npm install
# 或者使用 yarn
yarn install
```

2. **配置环境变量**
```bash
# 复制配置文件
cp .env.example .env

# 编辑配置文件
notepad .env  # Windows
# 或
vim .env     # Linux/Mac
```

3. **启动机器人**
```bash
npm start
# 或者开发模式（自动重启）
npm run dev
```

4. **扫码登录**
   - 启动后会显示二维码
   - 使用微信扫码登录
   - 等待登录成功提示

## 📖 使用说明

### 私聊功能

机器人会自动回复包含以下关键词的私聊消息：

- `帮助` 或 `help` - 显示帮助信息
- `时间` - 显示当前时间
- `你好`、`hi`、`hello` - 问候回复
- `bot`、`机器人` - 触发默认回复

### 群聊功能

在群聊中，需要 @机器人 才会触发回复：

- `@机器人 帮助` - 显示帮助信息
- `@机器人 时间` - 显示当前时间
- `@机器人 其他内容` - 通用回复

### 自动功能

- **自动通过好友申请**: 自动同意所有好友申请并发送欢迎消息
- **新成员欢迎**: 群聊有新成员加入时自动发送欢迎消息

## ⚙️ 配置说明

### 环境变量

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `BOT_NAME` | 机器人名称 | `WeChat Bot` |
| `AUTO_REPLY` | 是否开启自动回复 | `true` |
| `LOG_LEVEL` | 日志级别 | `info` |
| `DEBUG` | 调试模式 | `false` |

### 自定义回复

编辑 `bot.js` 文件中的 `config` 对象来自定义：

```javascript
const config = {
  // 触发关键词
  triggerKeywords: ['bot', '机器人', 'help', '帮助'],
  
  // 欢迎消息
  welcomeMessage: '👋 欢迎加入群聊！我是智能助手，有问题可以@我哦~',
  
  // 默认回复
  defaultReply: '你好！我是微信机器人🤖...'
}
```

## 🔧 开发指南

### 项目结构

```
wechaty-bot/
├── bot.js              # 主程序文件
├── package.json        # 项目配置
├── .env.example        # 环境变量模板
├── .env               # 环境变量配置（需要创建）
└── README.md          # 说明文档
```

### 添加新功能

1. **添加新的消息处理逻辑**

在 `handlePrivateMessage` 或 `handleGroupMessage` 函数中添加新的条件判断：

```javascript
else if (content.includes('新功能')) {
  reply = '这是新功能的回复'
}
```

2. **添加新的事件处理**

```javascript
bot.on('room-leave', async (room, leaverList) => {
  // 处理群成员离开事件
})
```

3. **集成外部API**

```javascript
const axios = require('axios')

// 在消息处理函数中调用API
const response = await axios.get('https://api.example.com/data')
```

## 🚨 注意事项

### 账号安全

- ⚠️ **强烈建议使用微信小号**，避免主号被封
- 🚫 **禁止用于违法用途**，如发送广告、诈骗信息等
- 📊 **控制消息频率**，避免被微信检测为异常行为
- 🔒 **保护好登录信息**，不要在公共场所扫码登录

### 技术限制

- 📱 基于微信网页版协议，功能受限于网页版微信
- 🔄 微信可能会更新协议，导致机器人失效
- 💾 不支持发送文件、语音等多媒体消息
- 👥 群聊功能可能受到微信限制

### 稳定性

- 🔌 保持网络连接稳定
- 💻 建议在服务器上运行，保证24小时在线
- 📝 定期查看日志，及时发现问题
- 🔄 遇到异常时自动重启

## 🐛 常见问题

### Q: 无法登录怎么办？

A: 
1. 检查网络连接
2. 确保微信账号可以正常登录网页版微信
3. 尝试重新启动程序
4. 检查是否被微信限制登录

### Q: 机器人不回复消息？

A:
1. 检查 `AUTO_REPLY` 配置是否为 `true`
2. 确认消息包含触发关键词
3. 查看控制台日志是否有错误
4. 检查消息类型是否为文本消息

### Q: 群聊中无法触发回复？

A:
1. 确保消息中 @了机器人
2. 检查机器人是否在该群聊中
3. 确认群聊功能没有被禁用

### Q: 依赖安装失败？

A:
1. 检查 Node.js 版本是否 >= 16.0.0
2. 尝试清除缓存：`npm cache clean --force`
3. 使用淘宝镜像：`npm config set registry https://registry.npmmirror.com`
4. 尝试使用 yarn 代替 npm

## 📚 相关资源

- [Wechaty 官方文档](https://wechaty.js.org/)
- [Wechaty GitHub](https://github.com/wechaty/wechaty)
- [微信机器人开发指南](https://wechaty.js.org/docs/)
- [Node.js 官方文档](https://nodejs.org/)

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**免责声明**: 本项目仅用于技术研究和学习，使用时需遵守相关法律法规，禁止用于任何违法或侵犯他人权益的行为。