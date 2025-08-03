#!/usr/bin/env node

/**
 * Wechaty 机器人测试脚本
 * 用于验证机器人的基本功能
 */

const { WechatyBuilder, ScanStatus, log } = require('wechaty')

// 简单的测试机器人
async function testBot() {
  console.log('🧪 启动测试机器人...')
  
  const bot = WechatyBuilder.build({
    name: 'test-bot',
  })
  
  bot
    .on('scan', (qrcode, status) => {
      if (status === ScanStatus.Waiting) {
        console.log('📱 请扫描二维码登录')
        console.log('二维码链接:', `https://wechaty.js.org/qrcode/${encodeURIComponent(qrcode)}`)
      }
    })
    .on('login', (user) => {
      console.log('✅ 登录成功:', user.name())
      console.log('🤖 机器人已准备就绪！')
    })
    .on('logout', (user) => {
      console.log('👋 已登出:', user.name())
    })
    .on('message', async (msg) => {
      if (msg.self()) return
      
      const contact = msg.talker()
      const content = msg.text()
      const room = msg.room()
      
      console.log('\n📨 收到消息:')
      console.log('发送者:', contact.name())
      console.log('内容:', content)
      
      if (room) {
        console.log('群聊:', await room.topic())
      }
      
      // 简单的回复测试
      if (content === 'ping') {
        await msg.say('pong')
        console.log('🤖 回复: pong')
      } else if (content === '测试') {
        await msg.say('机器人运行正常！✅')
        console.log('🤖 回复: 机器人运行正常！✅')
      }
    })
    .on('error', (error) => {
      console.error('❌ 错误:', error)
    })
  
  try {
    await bot.start()
    console.log('🚀 测试机器人启动成功！')
  } catch (error) {
    console.error('❌ 启动失败:', error)
  }
}

// 优雅关闭
process.on('SIGINT', () => {
  console.log('\n🛑 正在关闭测试机器人...')
  process.exit(0)
})

if (require.main === module) {
  testBot().catch(console.error)
}

module.exports = { testBot }