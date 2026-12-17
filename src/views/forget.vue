<template>
    <back></back>
    <div id="forgetContent">
        <el-button 
      class="back-button" 
      icon="el-icon-arrow-left" 
      @click="goBack">
    </el-button>
      <div class="forget-form">
        <h2>忘记密码</h2>
        <el-form 
          :model="form" 
          :rules="rules" 
          ref="formRef"
          @submit.prevent="submitForm"
        >
          <!-- 账号输入 -->
          <el-form-item prop="username">
            <el-input
              v-model="form.username"
              placeholder="请输入注册账号"
              prefix-icon="User"
            />
          </el-form-item>
  
          <!-- 邮箱输入 -->
          <el-form-item prop="email">
            <el-input
              v-model="form.email"
              placeholder="请输入绑定邮箱"
              prefix-icon="Message"
            />
          </el-form-item>
  
          <!-- 验证码输入 -->
          <el-form-item prop="captcha">
            <div class="captcha-input">
              <el-input
                v-model="form.captcha"
                placeholder="请输入验证码"
                prefix-icon="Key"
              />
              <el-button 
                :disabled="isSending"
                @click="sendCaptcha"
              >
                {{ sendBtnText }}
              </el-button>
            </div>
          </el-form-item>
  
          <!-- 提交按钮 -->
          <el-form-item>
            <el-button 
              type="primary" 
              native-type="submit"
              :loading="submitting"
            >
              立即验证
            </el-button>
          </el-form-item>
        </el-form>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, reactive } from 'vue'
  import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
  import router from '@/router'
  import back from '@/scene/back.vue'
  const goBack = () => {
  router.go(-1)  // Go back to the previous page
}
  // 表单数据
  const form = reactive({
    username: '',
    email: '',
    captcha: ''
  })
  
  // 表单验证规则
  const rules = reactive<FormRules>({
    username: [
      { required: true, message: '账号不能为空', trigger: 'blur' }
    ],
    email: [
      { required: true, message: '邮箱不能为空', trigger: 'blur' },
      { type: 'email', message: '请输入正确的邮箱格式', trigger: ['blur', 'change'] }
    ],
    captcha: [
      { required: true, message: '验证码不能为空', trigger: 'blur' },
      { len: 6, message: '验证码长度为6位', trigger: 'blur' }
    ]
  })
  
  // 表单引用
  const formRef = ref<FormInstance>()
  
  // 发送验证码状态
  const isSending = ref(false)
  const sendBtnText = ref('获取验证码')
  let countdown = 60
  
  // 提交状态
  const submitting = ref(false)
  
  // 发送验证码
  const sendCaptcha = async () => {
    try {
      // 先验证邮箱和账号
      const valid = await formRef.value?.validateField(['username', 'email'])
      
      // 模拟API调用
      isSending.value = true
      // 实际应调用API发送验证码
      // await sendCaptchaAPI({ 
      //   username: form.username,
      //   email: form.email 
      // })
      
      // 启动倒计时
      const timer = setInterval(() => {
        countdown--
        sendBtnText.value = `${countdown}秒后重发`
        if (countdown <= 0) {
          clearInterval(timer)
          sendBtnText.value = '重新发送'
          isSending.value = false
          countdown = 60
        }
      }, 1000)
      
      ElMessage.success('验证码已发送到邮箱')
    } catch (error) {
      ElMessage.error('验证码发送失败')
    }
  }
  
  // 提交表单
  const submitForm = async () => {
    try {
      submitting.value = true
      await formRef.value?.validate()
      
      // 模拟验证码验证
      // await verifyCaptchaAPI({
      //   username: form.username,
      //   email: form.email,
      //   captcha: form.captcha
      // })
      
      ElMessage.success('验证成功')
      router.push({
        path: '/home/login',
        // query: { username: form.username }
      })
    } catch (error) {
      ElMessage.error('验证失败，请检查输入信息')
    } finally {
      submitting.value = false
    }
  }
  </script>
  
  <style scoped>
  #forgetContent {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background:none;
    position: absolute;
    top: 0;
  }
  
  .forget-form {
    width: 500px;
    padding: 80px;
    border-radius: 8px;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    position: relative;
    top: 280px;

  }
  
  h2 {
    text-align: center;
    margin-bottom: 30px;
    font-family: '宋体';
  }
  
  .captcha-input {
    display: flex;
    gap: 10px;
  }
  
  .captcha-input .el-button {
    width: 120px;
    flex-shrink: 0;
  }
  .back-button {
    position: absolute;
    top: 40px;
    left: 40px;
  }
  </style>