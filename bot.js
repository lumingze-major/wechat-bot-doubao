#!/usr/bin/env node

/**
 * Wechaty 微信机器人 - 简化版
 * 
 * 功能:
 * - 自动回复私聊消息
 * - 群聊@机器人回复
 * - 自动通过好友申请
 * - 新朋友入群欢迎
 */

const { WechatyBuilder, ScanStatus, log } = require('wechaty')
const QrcodeTerminal = require('qrcode-terminal')
require('dotenv').config()

// 配置信息
const config = {
  // 机器人名称
  name: process.env.BOT_NAME || 'WeChat Bot',
  
  // 触发关键词
  triggerKeywords: ['bot', '机器人', 'help', '帮助'],
  
  // 自动回复开关
  autoReply: process.env.AUTO_REPLY !== 'false',
  
  // 欢迎消息
  welcomeMessage: '👋 欢迎加入群聊！我是智能助手，有问题可以@我哦~',
  
  // 默认回复
  defaultReply: '你好！我是微信机器人🤖\n\n可用命令:\n• 发送 "帮助" 查看更多功能\n• 发送 "时间" 获取当前时间\n• 发送 "天气 城市名" 查询天气'
}

/**
 * 创建机器人实例
 */
function createBot() {
  return WechatyBuilder.build({
    name: config.name,
  })
}

/**
 * 处理扫码登录
 */
function onScan(qrcode, status) {
  if (status === ScanStatus.Waiting || status === ScanStatus.Timeout) {
    const qrcodeImageUrl = [
      'https://wechaty.js.org/qrcode/',
      encodeURIComponent(qrcode),
    ].join('')
    
    log.info('机器人', '请扫描二维码登录: %s', qrcodeImageUrl)
    log.info('机器人', '或者在终端扫描下方二维码:')
    
    QrcodeTerminal.generate(qrcode, { small: true })
  } else {
    log.info('机器人', '扫码状态: %s(%s)', ScanStatus[status], status)
  }
}

/**
 * 处理登录成功
 */
function onLogin(user) {
  log.info('机器人', '登录成功: %s', user)
  console.log(`\n🎉 机器人 ${user.name()} 登录成功！`)
  console.log('📱 开始监听微信消息...')
}

/**
 * 处理登出
 */
function onLogout(user) {
  log.info('机器人', '登出: %s', user)
  console.log(`👋 机器人 ${user.name()} 已登出`)
}

/**
 * 处理收到的消息
 */
async function onMessage(msg) {
  const contact = msg.talker()
  const content = msg.text()
  const room = msg.room()
  const isText = msg.type() === msg.constructor.Type.Text
  
  // 忽略自己发送的消息
  if (msg.self()) {
    return
  }
  
  // 只处理文本消息
  if (!isText) {
    return
  }
  
  console.log(`\n📨 收到消息:`)
  console.log(`👤 发送者: ${contact.name()}`)
  console.log(`💬 内容: ${content}`)
  
  if (room) {
    console.log(`🏠 群聊: ${await room.topic()}`)
    await handleGroupMessage(msg, room, contact, content)
  } else {
    console.log(`📱 私聊消息`)
    await handlePrivateMessage(msg, contact, content)
  }
}

/**
 * 处理私聊消息
 */
async function handlePrivateMessage(msg, contact, content) {
  if (!config.autoReply) {
    return
  }
  
  let reply = ''
  
  // 根据关键词回复
  if (content.includes('帮助') || content.includes('help')) {
    reply = config.defaultReply
  } else if (content.includes('时间')) {
    reply = `🕐 当前时间: ${new Date().toLocaleString('zh-CN')}`
  } else if (content.includes('你好') || content.includes('hi') || content.includes('hello')) {
    reply = `你好 ${contact.name()}！👋\n我是智能助手，有什么可以帮助你的吗？`
  } else if (content.includes('天气')) {
    reply = '🌤️ 天气查询功能开发中，敬请期待！'
  } else {
    // 检查是否包含触发关键词
    const hasTrigger = config.triggerKeywords.some(keyword => 
      content.toLowerCase().includes(keyword.toLowerCase())
    )
    
    if (hasTrigger) {
      reply = config.defaultReply
    }
  }
  
  if (reply) {
    console.log(`🤖 回复: ${reply}`)
    await msg.say(reply)
  }
}

/**
 * 处理群聊消息
 */
async function handleGroupMessage(msg, room, contact, content) {
  const mentionSelf = await msg.mentionSelf()
  
  // 只回复@机器人的消息
  if (!mentionSelf) {
    return
  }
  
  console.log(`🔔 被@了！`)
  
  let reply = ''
  
  if (content.includes('帮助') || content.includes('help')) {
    reply = `@${contact.name()} ${config.defaultReply}`
  } else if (content.includes('时间')) {
    reply = `@${contact.name()} 🕐 当前时间: ${new Date().toLocaleString('zh-CN')}`
  } else {
    reply = `@${contact.name()} 你好！我是群助手🤖，有什么可以帮助你的吗？`
  }
  
  if (reply) {
    console.log(`🤖 群聊回复: ${reply}`)
    await room.say(reply)
  }
}

/**
 * 处理好友申请
 */
async function onFriendship(friendship) {
  try {
    console.log(`\n👥 收到好友申请`)
    console.log(`👤 申请人: ${friendship.contact().name()}`)
    console.log(`💬 验证消息: ${friendship.hello()}`)
    
    if (friendship.type() === friendship.constructor.Type.Receive) {
      // 自动通过好友申请
      await friendship.accept()
      console.log(`✅ 已自动通过好友申请`)
      
      // 发送欢迎消息
      setTimeout(async () => {
        await friendship.contact().say('👋 你好！感谢添加我为好友，我是智能助手，有问题随时找我哦~')
      }, 3000)
    }
  } catch (error) {
    console.error('处理好友申请失败:', error)
  }
}

/**
 * 处理群成员变化
 */
async function onRoomJoin(room, inviteeList, inviter) {
  try {
    const nameList = inviteeList.map(c => c.name()).join(', ')
    console.log(`\n🎉 新成员加入群聊`)
    console.log(`🏠 群聊: ${await room.topic()}`)
    console.log(`👥 新成员: ${nameList}`)
    console.log(`👤 邀请人: ${inviter.name()}`)
    
    // 发送欢迎消息
    const welcomeMsg = `${config.welcomeMessage}\n\n欢迎 ${nameList} 加入群聊！🎉`
    await room.say(welcomeMsg)
  } catch (error) {
    console.error('处理群成员加入失败:', error)
  }
}

/**
 * 处理错误
 */
function onError(error) {
  console.error('❌ 机器人出错:', error)
}

/**
 * 启动机器人
 */
async function startBot() {
  console.log('🚀 正在启动 Wechaty 微信机器人...')
  
  try {
    const bot = createBot()
    
    // 绑定事件处理器
    bot
      .on('scan', onScan)
      .on('login', onLogin)
      .on('logout', onLogout)
      .on('message', onMessage)
      .on('friendship', onFriendship)
      .on('room-join', onRoomJoin)
      .on('error', onError)
    
    // 启动机器人
    await bot.start()
    
    // 全局变量，供其他函数使用
    global.bot = bot
    
  } catch (error) {
    console.error('❌ 启动机器人失败:', error)
    console.log('\n💡 可能的解决方案:')
    console.log('1. 检查网络连接')
    console.log('2. 确保微信账号可以登录网页版微信')
    console.log('3. 尝试重新启动程序')
    console.log('4. 检查Node.js版本是否 >= 16.0.0')
    process.exit(1)
  }
}

/**
 * 优雅关闭
 */
process.on('SIGINT', async () => {
  console.log('\n🛑 正在关闭机器人...')
  if (global.bot) {
    await global.bot.stop()
  }
  process.exit(0)
})

// 启动机器人
if (require.main === module) {
  startBot().catch(console.error)
}

module.exports = { startBot, createBot }