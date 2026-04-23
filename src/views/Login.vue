<template>
  <div class="login-container">
    <div class="login-left">
      <div class="brand">
        <h1>不良资产数智化生态平台</h1>
        <p>基于 AI 大模型与区块链技术<br>实现不良资产全生命周期智能化管理</p>
      </div>
      <div class="features">
        <div class="feature-item">
          <i class="el-icon-data-line"></i>
          <span>智能估值</span>
        </div>
        <div class="feature-item">
          <i class="el-icon-document"></i>
          <span>尽职调查</span>
        </div>
        <div class="feature-item">
          <i class="el-icon-finished"></i>
          <span>风险评估</span>
        </div>
        <div class="feature-item">
          <i class="el-icon-s-order"></i>
          <span>区块链存证</span>
        </div>
      </div>
    </div>
    
    <div class="login-right">
      <el-card class="login-card">
        <h2>用户登录</h2>
        <el-form
          ref="loginForm"
          :model="loginForm"
          :rules="rules"
          label-width="80px"
          @submit.native.prevent="handleLogin"
        >
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              prefix-icon="el-icon-user"
            />
          </el-form-item>
          
          <el-form-item label="密码" prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              prefix-icon="el-icon-lock"
              show-password
            />
          </el-form-item>
          
          <el-form-item label="验证码" prop="captcha">
            <div class="captcha-row">
              <el-input
                v-model="loginForm.captcha"
                placeholder="请输入验证码"
                prefix-icon="el-icon-circle-check"
                style="flex: 1"
              />
              <canvas
                ref="captchaCanvas"
                width="120"
                height="40"
                class="captcha-canvas"
                @click="refreshCaptcha"
              />
            </div>
          </el-form-item>
          
          <el-form-item>
            <el-button
              type="primary"
              native-type="submit"
              :loading="loading"
              style="width: 100%"
            >
              登录
            </el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  name: 'Login',
  
  data() {
    const validateCaptcha = (rule, value, callback) => {
      if (!value) {
        callback(new Error('请输入验证码'));
      } else if (value.toLowerCase() !== this.captchaText.toLowerCase()) {
        callback(new Error('验证码错误'));
      } else {
        callback();
      }
    };
    
    return {
      loading: false,
      loginForm: {
        username: '',
        password: '',
        captcha: '',
      },
      rules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
        ],
        captcha: [
          { required: true, validator: validateCaptcha, trigger: 'blur' },
        ],
      },
      captchaText: '',
    };
  },
  
  mounted() {
    this.drawCaptcha();
  },
  
  methods: {
    ...mapActions(['login']),
    
    // 绘制验证码
    drawCaptcha() {
      const canvas = this.$refs.captchaCanvas;
      const ctx = canvas.getContext('2d');
      
      // 清空画布
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 生成随机验证码
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
      let captcha = '';
      for (let i = 0; i < 4; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      this.captchaText = captcha;
      
      // 绘制背景
      ctx.fillStyle = '#f0f0f0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // 绘制干扰线
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`;
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.stroke();
      }
      
      // 绘制验证码文字
      ctx.font = 'bold 24px Arial';
      ctx.fillStyle = '#333';
      for (let i = 0; i < captcha.length; i++) {
        const x = 20 + i * 25;
        const y = 28;
        const angle = (Math.random() - 0.5) * 0.3;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.fillText(captcha[i], 0, 0);
        ctx.restore();
      }
    },
    
    refreshCaptcha() {
      this.loginForm.captcha = '';
      this.drawCaptcha();
    },
    
    // 登录
    handleLogin() {
      this.$refs.loginForm.validate(async (valid) => {
        if (!valid) return;
        
        this.loading = true;
        try {
          await this.login(this.loginForm);
          this.$message.success('登录成功');
          this.$router.push('/asset');
        } catch (error) {
          this.$message.error(error.message || '登录失败');
          this.refreshCaptcha();
        } finally {
          this.loading = false;
        }
      });
    },
  },
};
</script>

<style lang="scss" scoped>
.login-container {
  display: flex;
  min-height: 100vh;
  
  .login-left {
    flex: 1;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: #fff;
    padding: 48px;
    
    .brand {
      text-align: center;
      margin-bottom: 48px;
      
      h1 {
        font-size: 36px;
        margin-bottom: 16px;
      }
      
      p {
        font-size: 18px;
        opacity: 0.9;
        line-height: 1.6;
      }
    }
    
    .features {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
      
      .feature-item {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 16px;
        
        i {
          font-size: 24px;
        }
      }
    }
  }
  
  .login-right {
    width: 480px;
    display: flex;
    justify-content: center;
    align-items: center;
    background: #fff;
    padding: 48px;
    
    .login-card {
      width: 100%;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      
      h2 {
        text-align: center;
        margin-bottom: 32px;
        color: #333;
      }
      
      .captcha-row {
        display: flex;
        gap: 12px;
        
        .captcha-canvas {
          cursor: pointer;
          border-radius: 4px;
        }
      }
    }
  }
}
</style>
