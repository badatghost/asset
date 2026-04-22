<template>
  <div class="login-container">
    <!-- 左侧装饰区域 -->
    <div class="login-left">
      <div class="login-left-content">
        <div class="logo">
          <img src="@/assets/images/logo.png" alt="logo" />
        </div>
        <h1 class="title">不良资产数智化生态平台</h1>
        <p class="subtitle">数智化不良资产全生命周期管理</p>
        
        <div class="features">
          <div class="feature-item">
            <i class="el-icon-lock"></i>
            <span>AI 智能估值 · 精准定价</span>
          </div>
          <div class="feature-item">
            <i class="el-icon-document"></i>
            <span>区块链存证 · 安全可信</span>
          </div>
          <div class="feature-item">
            <i class="el-icon-s-grid"></i>
            <span>252 字段标准化管理</span>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 右侧登录表单 -->
    <div class="login-right">
      <div class="login-form-container">
        <h2 class="form-title">登录账户</h2>
        <p class="form-subtitle">欢迎回到不良资产管理平台</p>
        
        <el-form
          ref="loginForm"
          :model="loginForm"
          :rules="loginRules"
          class="login-form"
          autocomplete="on"
          label-position="left"
        >
          <!-- 验证码 -->
          <div class="captcha-wrapper">
            <el-form-item prop="captcha">
              <el-input
                ref="captchaInput"
                v-model="loginForm.captcha"
                type="text"
                placeholder="请输入验证码"
                class="captcha-input"
                @keyup.enter.native="handleLogin"
              />
              <canvas ref="captchaCanvas" width="100" height="40" class="captcha-canvas" @click="refreshCaptcha" />
              <i class="el-icon-refresh captcha-refresh" @click="refreshCaptcha"></i>
            </el-form-item>
          </div>
          
          <!-- 用户名 -->
          <el-form-item prop="username">
            <el-input
              ref="username"
              v-model="loginForm.username"
              placeholder="用户名 / 邮箱"
              name="username"
              type="text"
              tabindex="1"
              autocomplete="on"
              prefix-icon="el-icon-user"
            >
            </el-input>
          </el-form-item>
          
          <!-- 密码 -->
          <el-form-item prop="password">
            <el-input
              ref="password"
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              name="password"
              tabindex="2"
              autocomplete="on"
              prefix-icon="el-icon-lock"
              :type="passwordType"
              @keyup.enter.native="handleLogin"
            >
              <i 
                slot="suffix" 
                class="el-icon-view password-toggle"
                @click="showPassword"
              ></i>
            </el-input>
          </el-form-item>
          
          <!-- 记住我 & 忘记密码 -->
          <div class="form-options">
            <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
            <span class="forgot-link">
              <router-link to="/forgot-password">忘记密码?</router-link>
            </span>
          </div>
          
          <!-- 登录按钮 -->
          <el-button
            :loading="loading"
            type="primary"
            class="login-button"
            @click.native.prevent="handleLogin"
          >
            {{ loading ? '登录中...' : '登 录' }}
          </el-button>
          
          <!-- 注册链接 -->
          <div class="register-link">
            还没有账户?
            <router-link to="/register">立即注册</router-link>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        username: '',
        password: '',
        captcha: '',
        captchaId: '',
        remember: false
      },
      loginRules: {
        username: [
          { required: true, trigger: 'blur', message: '请输入用户名' }
        ],
        password: [
          { required: true, trigger: 'blur', message: '请输入密码' },
          { min: 6, message: '密码至少6个字符', trigger: 'blur' }
        ],
        captcha: [
          { required: true, trigger: 'blur', message: '请输入验证码' }
        ]
      },
      loading: false,
      passwordType: 'password',
      captchaCode: ''
    }
  },
  mounted() {
    this.refreshCaptcha()
  },
  methods: {
    // 刷新验证码
    refreshCaptcha() {
      // 生成随机验证码
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
      let code = ''
      for (let i = 0; i < 4; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length))
      }
      this.captchaCode = code
      this.loginForm.captchaId = Date.now().toString()
      
      // 绘制验证码
      this.$nextTick(() => {
        this.drawCaptcha()
      })
    },
    
    // 绘制验证码
    drawCaptcha() {
      const canvas = this.$refs.captchaCanvas
      if (!canvas) return
      
      const ctx = canvas.getContext('2d')
      const width = canvas.width
      const height = canvas.height
      
      // 清空画布
      ctx.clearRect(0, 0, width, height)
      
      // 绘制背景
      ctx.fillStyle = '#f0f4f8'
      ctx.fillRect(0, 0, width, height)
      
      // 绘制干扰线
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(${155 + Math.random() * 100}, ${155 + Math.random() * 100}, ${155 + Math.random() * 100}, 0.5)`
        ctx.beginPath()
        ctx.moveTo(Math.random() * width, Math.random() * height)
        ctx.lineTo(Math.random() * width, Math.random() * height)
        ctx.stroke()
      }
      
      // 绘制验证码
      ctx.font = 'bold 28px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillStyle = '#409EFF'
      
      const chars = this.captchaCode.split('')
      const charWidth = width / 5
      
      chars.forEach((char, index) => {
        const x = charWidth * (index + 1.5)
        const y = height / 2 + (Math.random() - 0.5) * 10
        const rotation = (Math.random() - 0.5) * 0.3
        
        ctx.save()
        ctx.translate(x, y)
        ctx.rotate(rotation)
        ctx.fillText(char, 0, 0)
        ctx.restore()
      })
    },
    
    // 显示密码
    showPassword() {
      this.passwordType = this.passwordType === 'password' ? 'text' : 'password'
    },
    
    // 登录
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          // 验证验证码
          if (this.loginForm.captcha.toLowerCase() !== this.captchaCode.toLowerCase()) {
            this.$message.error('验证码错误')
            this.refreshCaptcha()
            return
          }
          
          this.loading = true
          this.$store.dispatch('user/login', this.loginForm)
            .then(() => {
              this.$router.push({ path: '/' })
              this.loading = false
            })
            .catch(() => {
              this.loading = false
              this.refreshCaptcha()
            })
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  min-height: 100vh;
  
  .login-left {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    
    .login-left-content {
      max-width: 500px;
      padding: 40px;
      
      .logo img {
        height: 80px;
        margin-bottom: 20px;
      }
      
      .title {
        font-size: 36px;
        color: #fff;
        margin-bottom: 16px;
      }
      
      .subtitle {
        font-size: 18px;
        color: rgba(255, 255, 255, 0.8);
        margin-bottom: 40px;
      }
      
      .features {
        .feature-item {
          display: flex;
          align-items: center;
          color: #fff;
          margin-bottom: 20px;
          
          i {
            width: 40px;
            height: 40px;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 16px;
            font-size: 18px;
          }
        }
      }
    }
  }
  
  .login-right {
    width: 500px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
    
    .login-form-container {
      width: 350px;
      padding: 40px;
      
      .form-title {
        font-size: 28px;
        color: #333;
        margin-bottom: 8px;
        text-align: center;
      }
      
      .form-subtitle {
        font-size: 14px;
        color: #999;
        margin-bottom: 30px;
        text-align: center;
      }
      
      .login-form {
        .captcha-wrapper {
          margin-bottom: 22px;
          
          .captcha-input {
            width: 180px;
            text-transform: uppercase;
          }
          
          .captcha-canvas {
            border-radius: 4px;
            cursor: pointer;
            margin-left: 10px;
            vertical-align: middle;
          }
          
          .captcha-refresh {
            margin-left: 10px;
            font-size: 18px;
            color: #999;
            cursor: pointer;
            
            &:hover {
              color: #409EFF;
            }
          }
        }
        
        .password-toggle {
          cursor: pointer;
          color: #999;
          
          &:hover {
            color: #409EFF;
          }
        }
        
        .form-options {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          
          .forgot-link a {
            color: #409EFF;
            text-decoration: none;
            
            &:hover {
              text-decoration: underline;
            }
          }
        }
        
        .login-button {
          width: 100%;
          height: 45px;
          font-size: 16px;
          margin-bottom: 20px;
        }
        
        .register-link {
          text-align: center;
          color: #666;
          
          a {
            color: #409EFF;
            text-decoration: none;
            
            &:hover {
              text-decoration: underline;
            }
          }
        }
      }
    }
  }
}
</style>
