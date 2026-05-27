<template>
  <div>
    <!--头部-->
    <div class="front-header">
      <div class="front-header-left">
        <img src="@/assets/imgs/logo.png" alt="">
        <div class="title">AI问诊</div>
      </div>

      <div class="front-header-right">
          <div style="display: flex; align-items: center; gap: 16px">
          </div>
      </div>
    </div>
    <!--主体-->
    <div class="main-body">
      <router-view ref="child" @update:user="updateUser" />
    </div>

    <!-- AI智能助手对话框 -->
    <el-dialog
        title="问诊AI助手 - 小医"
        :visible.sync="aiChatVisible"
        width="60%"
        :close-on-click-modal="false"
        class="ai-chat-dialog"
    >
      <div class="ai-chat-container" style="height: 20%">
        <!-- 对话历史 -->
        <div class="chat-history" ref="chatHistory">
          <div v-if="chatMessages.length === 0" class="welcome-message">
            <div class="welcome-text">
              <h4>欢迎使用问诊AI助手</h4>
              <p>我是您的专业就医问诊顾问，可以帮您提供问诊方案，提供合适的建议</p>
            </div>
            <!-- 提示词建议 -->
            <div class="prompt-suggestions">
              <div class="suggestions-title">您可以这样问我：</div>
              <div class="suggestion-tags">
                <span class="suggestion-tag" @click="usePrompt('宠物感冒吃什么药')">宠物感冒吃什么药</span>
                <span class="suggestion-tag" @click="usePrompt('宠物发烧怎么办')">宠物发烧怎么办</span>
                <span class="suggestion-tag" @click="usePrompt('宠物饲养技巧')">宠物饲养技巧</span>

              </div>
            </div>
          </div>
          <div v-for="(message, index) in chatMessages" :key="index" class="message-item">
            <div v-if="message.role === 'user'" class="user-message">
              <div class="message-content">{{ message.content }}</div>
              <div class="message-avatar">
                <img src="@/assets/imgs/logo.png" alt="用户头像" class="user-avatar-img">
              </div>
            </div>
            <div v-else class="ai-message">
              <div class="message-avatar">
                <i class="el-icon-chat-dot-round"></i>
              </div>
              <div class="message-content" :class="{ 'streaming': message.streaming }">
                <div v-if="chatMessages1" class="message-text" v-html="formatMessageContent(chatMessages1)"></div>
<!--                <div v-if="message.content" class="message-text" v-html="formatMessageContent(message.content)"></div>-->
                <div v-if="message.streaming && message.content" class="streaming-cursor">|</div>
              </div>
            </div>
          </div>
          <div v-if="isLoading" class="ai-message">
            <div class="message-avatar">
              <i class="el-icon-chat-dot-round"></i>
            </div>
            <div class="message-content loading">
              <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
              小医正在为您分析中...
            </div>
          </div>
        </div>

        <!-- 输入区域 -->
        <div style="margin-top: 1%" class="but-but">
          <div class="chat-input-area" >
            <uni-easyinput
                v-model="currentMessage"
                placeholder="请咨询宠物就医问诊相关问题..."
                @keyup.enter.native="sendMessage"
                :disabled="isLoading"
                class="chat-input"
            >
            </uni-easyinput>
<!--            <div slot="footer" class="dialog-footer">-->
<!--              <el-button @click="clearChat()" size="small" class="clear-btn">清空对话</el-button>-->
<!--              <el-button @click="aiChatVisible = false" class="btn-primary">关闭</el-button>-->
<!--            </div>-->

<!--          </div>-->
<!--          <div class="chat-input-area">-->
<!--            <el-button @click="sendMessage()" style="background-color: rgb(255, 166, 106);text-align: center"-->
<!--                    slot="append"-->
<!--                    :disabled="isLoading || !currentMessage"-->
<!--                    class="send-button">提问</el-button>-->
            <view @click="sendMessage()"
                  slot="append"
                  style="background-color: rgb(255, 166, 106);text-align: center"
                  class="send-button">提问</view>


          </div>

        </div>
        </div>



    </el-dialog>
  </div>

</template>

<script>
import {HuiyuanPageBase} from "../../util/pagebase";
import drapper from "../../util/drapper";
// import { fetch } from '@ray-js/wechat';
export default {
  name: "FrontLayout",

  data () {
    return {
      top: '',
      notice: [],
      name:'',
      user: {},
      aiChatVisible: false,
      chatMessages: [],
      currentMessage: '',
      isLoading: false,
      accountInfo:{},
      chatMessages1:''
    }
  },

  mounted() {
    // this.loadNotice()
  },
  methods: {
    loadNotice() {
      this.$request.get('/notice/selectAll').then(res => {
        this.notice = res.data
        let i = 0
        if (this.notice && this.notice.length) {
          this.top = this.notice[0].content
          setInterval(() => {
            this.top = this.notice[i].content
            i++
            if (i === this.notice.length) {
              i = 0
            }
          }, 2500)
        }
      })
    },
    updateUser() {
      this.user = {};   // 重新获取下用户的最新信息
    },
    search() {
      let name = this.name ? this.name : ''
      location.href = '/front/search?name=' + name
    },
    // 导航到指定页面
    navTo(url) {
      location.href = url
    },
    // 打开农产品AI助手对话框
    openAIChat() {
      this.aiChatVisible = true
    },
    // 发送消息
    async sendMessage() {
      console.log("sendMessage")
      // if (!this.currentMessage.trim() || this.isLoading) return

      const userMessage = this.currentMessage.trim()
      this.chatMessages.push({
        role: 'user',
        content: userMessage
      })

      this.currentMessage = ''
      this.isLoading = true

      // 添加AI消息占位符，用于流式更新
      const aiMessageIndex = this.chatMessages.length
      this.chatMessages.push({
        role: 'assistant',
        content: '',
        streaming: true
      })

      this.scrollToBottom()

      try {
        await this.callDeepSeekAPIStream(userMessage, aiMessageIndex)
      } catch (error) {
        this.chatMessages[aiMessageIndex] = {
          role: 'assistant',
          content: '抱歉，小医暂时无法回复，请稍后再试。',
          streaming: false
        }
        console.error('AI API调用失败:', error)
      } finally {
        this.isLoading = false
        if (this.chatMessages[aiMessageIndex]) {
          this.chatMessages[aiMessageIndex].streaming = false
        }
        this.scrollToBottom()
      }
    },
    // 流式调用DeepSeek API
    async callDeepSeekAPIStream(message, messageIndex) {
      const apiKey = 'sk-a7a3dda81838401fbc266e4abf8150d6'
      const apiUrl = 'https://api.deepseek.com/v1/chat/completions'

      const requestBody = {
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: '你是就医问诊的专业AI助手，名叫"小医"，专门为用户各种生病症状的等专业建议。' +
                '请用亲切、专业的语言回答用户问题，多使用医疗和营养相关的专业知识，回复要分段分点，结构清晰。'
          },
          ...this.chatMessages.slice(-6, -1).filter(msg => !msg.streaming), // 只发送最近5条非流式消息作为上下文
          {
            role: 'user',
            content: message
          }
        ],
        max_tokens: 100,
        temperature: 0.7,
        stream: true
      }
      console.log("myRequest1")
      // const response = await fetch(apiUrl, {
      //   method: 'POST',
      //   headers: {
      //     'Content-Type': 'application/json',
      //     'Authorization': `Bearer ${apiKey}`
      //   },
      //   body: JSON.stringify(requestBody)
      // })

      const response  = await drapper.myRequest({
        url: "/aiRecommend/recommend",
        method: 'POST',
        data: {
          query: message
        },
      });
      console.log("myRequest2", response.data)
      if(response.code == 200){
          response.data;
          this.chatMessages1 = response.data;
          return;
      }
      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`)
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let fullContent = ''

      try {
        while (true) {
          const { done, value } = await reader.read()
          console.log("done", done)
          console.log("value", value)
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() // 保留最后一个可能不完整的行

          for (const line of lines) {
            if (line.trim() === '') continue
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') continue

              try {
                const parsed = JSON.parse(data)
                const delta = parsed.choices?.[0]?.delta?.content
                if (delta) {
                  fullContent += delta
                  // 实时更新消息内容
                  this.$set(this.chatMessages, messageIndex, {
                    role: 'assistant',
                    content: this.formatStreamContent(fullContent),
                    streaming: true
                  })
                  this.scrollToBottom()
                }
              } catch (e) {
                // 忽略解析错误
              }
            }
          }
        }
      } finally {
        reader.releaseLock()
      }

      // 最终格式化内容
      this.$set(this.chatMessages, messageIndex, {
        role: 'assistant',
        content: this.formatFinalContent(fullContent),
        streaming: false
      })
    },

    // 格式化流式内容
    formatStreamContent(content) {
      // 实时显示内容，保持原始格式
      return content
    },

    // 格式化最终内容
    formatFinalContent(content) {
      // 确保内容格式良好，添加适当的分段
      let formatted = content.trim()

      // 如果内容没有明显的分段，尝试智能分段
      if (!formatted.includes('\n\n') && formatted.length > 100) {
        // 在句号后添加换行，但避免在数字后的句号
        formatted = formatted.replace(/([。！？])\s*(?=[一二三四五六七八九十\d\u4e00-\u9fff])/g, '$1\n\n')
      }

      return formatted
    },

    // 清空对话
    clearChat() {
      console.log("clearChat");
      this.$confirm('确定要清空所有对话记录吗？', '确认清空', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.chatMessages = []
        this.$message.success('对话记录已清空')
      }).catch(() => {})
    },
    // 滚动到底部
    scrollToBottom() {
      this.$nextTick(() => {
        const chatHistory = this.$refs.chatHistory
        if (chatHistory) {
          chatHistory.scrollTop = chatHistory.scrollHeight
        }
      })
    },
    // 格式化消息内容，支持换行和分段显示
    formatMessageContent(content) {
      if (!content) return ''

      // 将换行符转换为HTML换行
      let formatted = content.replace(/\n/g, '<br>')

      // 处理数字列表格式 (1. 2. 3.)
      formatted = formatted.replace(/^(\d+\.\s)/gm, '<strong>$1</strong>')

      // 处理中文序号 (一、二、三、)
      formatted = formatted.replace(/^([一二三四五六七八九十]+[、．])\s*/gm, '<strong>$1</strong>')

      // 处理要点符号 (• - *)
      formatted = formatted.replace(/^([•\-\*]\s)/gm, '<strong style="color: #ff6600;">$1</strong>')

      // 处理双换行为段落分隔
      formatted = formatted.replace(/<br><br>/g, '<br><div style="height: 8px;"></div>')

      return formatted
    },
    // 使用提示词
    usePrompt(prompt) {
      console.log("usePrompt");
      this.currentMessage = prompt
      this.sendMessage()
    },
  }

}
</script>

<style scoped>
@import "../../assets/css/front.css";

/* 农产品AI助手对话框样式 */
.ai-chat-dialog .el-dialog__header {
  background-color: #f8f9fa;
  border-bottom: 1px solid #e9ecef;
  padding: 20px 24px;
}

.ai-chat-dialog .el-dialog__title {
  font-size: 18px;
  font-weight: 500;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.ai-chat-dialog .el-dialog__title::before {
  content: "🤖";
  font-size: 20px;
}

.ai-chat-dialog .el-dialog__body {
  padding: 0;
}

.ai-chat-container {
  height: 450px;
  display: flex;
  flex-direction: column;
}

.chat-history {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  background-color: #fafafa;
  border-bottom: 1px solid #e9ecef;
}

.welcome-message {
  text-align: center;
  padding: 40px 20px;
  color: #666;
}

.welcome-icon {
  font-size: 48px;
  color: #ff6600;
  margin-bottom: 16px;
}

.welcome-text h4 {
  margin: 0 0 8px 0;
  font-size: 18px;
  color: #333;
}

.welcome-text p {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
}

.message-item {
  margin-bottom: 16px;
}

.user-message {
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  gap: 12px;
}

.ai-message {
  display: flex;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 12px;
}

.message-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.user-message .message-avatar {
  background-color: #ff6600;
  color: white;
}

.ai-message .message-avatar {
  background-color: #e9ecef;
  color: #666;
}

.message-content {
  max-width: 70%;
  padding: 12px 16px;
  border-radius: 12px;
  font-size: 14px;
  line-height: 1.5;
  word-wrap: break-word;
}

.user-message .message-content {
  background-color: #ff6600;
  color: white;
  border-bottom-right-radius: 4px;
}

.ai-message .message-content {
  background-color: white;
  color: #333;
  border: 1px solid #e9ecef;
  border-bottom-left-radius: 4px;
}

.message-content.loading {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
}

.message-content.streaming {
  position: relative;
}

.message-text {
  line-height: 1.6;
}

.streaming-cursor {
  display: inline-block;
  color: #ff6600;
  font-weight: bold;
  animation: blink 1s infinite;
  margin-left: 2px;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.typing-indicator {
  display: flex;
  gap: 3px;
}

.typing-indicator span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #ff6600;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(1) {
  animation-delay: -0.32s;
}

.typing-indicator span:nth-child(2) {
  animation-delay: -0.16s;
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0.8);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.chat-input-area {
  padding: 16px 20px;
  background-color: white;
}

.chat-input {
  width: 100%;
}

.send-button {
  display: block;
  background-color: #ff6600;
  border-color: #ff6600;
  color: white;
}

.send-button:hover:not(:disabled) {
  background-color: #e55a00;
  border-color: #e55a00;
}

.send-button:disabled {
  background-color: #e9ecef;
  border-color: #e9ecef;
  color: #999;
}

.dialog-footer {
  padding: 16px 24px;
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  text-align: right;
}

.clear-btn {
  border-color: #e9ecef;
  color: #666;
  margin-right: 12px;
}

.clear-btn:hover {
  border-color: #ff6600;
  color: #ff6600;
}

.close-btn {
  background-color: #ff6600;
  border-color: #ff6600;
  color: white;
}

.close-btn:hover {
  background-color: #e55a00;
  border-color: #e55a00;
}

/* 滚动条样式 */
.chat-history::-webkit-scrollbar {
  width: 6px;
}

.chat-history::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3px;
}

.chat-history::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3px;
}

.chat-history::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 用户头像样式 */
.user-avatar-img {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
}

/* 提示词建议样式 */
.prompt-suggestions {
  margin-top: 24px;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e9ecef;
}

.suggestions-title {
  font-size: 14px;
  color: #666;
  margin-bottom: 12px;
  font-weight: 500;
}

.suggestion-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-tag {
  display: inline-block;
  padding: 6px 12px;
  background-color: white;
  border: 1px solid #e9ecef;
  border-radius: 16px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.suggestion-tag:hover {
  background-color: #ff6600;
  border-color: #ff6600;
  color: white;
  transform: translateY(-1px);
}

/* 响应式调整 */
@media (max-width: 1200px) {
  .ai-chat-dialog .el-dialog {
    width: 70% !important;
  }
}

@media (max-width: 768px) {
  .ai-chat-dialog .el-dialog {
    width: 90% !important;
  }

  .suggestion-tags {
    flex-direction: column;
  }

  .suggestion-tag {
    text-align: center;
  }
  .clear-btn{
    border: 0px solid #000; /* 宽度 样式 颜色 */
    border-radius: 5px;
    background-color: rgb(255, 166, 106);
    height: 50px;
  }
  .btn-primary{
    border: 0px solid #000; /* 宽度 样式 颜色 */
    border-radius: 5px;
    background-color: rgb(255, 166, 106);
    height: 50px;
  }
}
</style>
<style>

.but-but{
  /*height: 50px;*/
  line-height: 50px;
  width: 100%;
  /*position: fixed;*/
  z-index: 10;
  bottom: 70px;
  background: #000;
}
</style>
