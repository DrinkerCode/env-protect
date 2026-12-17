<template>
    <img id="home_paper" src="@/assets/img/home/register/registerPaper.jpeg" alt="">
    
    <input 
      class="register_input" 
      v-model="registerForm.username" 
      placeholder="请输入用户名"
    >
    
    <input 
      class="register_input" 
      type="password" 
      v-model="registerForm.password" 
      placeholder="请输入密码"
    >
    
    <input 
      class="register_input" 
      v-model="registerForm.email" 
      placeholder="请输入邮箱"
      type="email"
    >
  
    <el-button 
      type="primary" 
      class="register_button" 
      @click="handleRegister"
    >
      立即注册
    </el-button>
    
    <el-button 
      class="login_link" 
      @click="goToLogin"
    >
      已有账号？去登录
    </el-button>
  </template>
  
  <script setup lang="ts">
  import router from '@/router';
import { ref } from 'vue'
  
  const registerForm = ref({
    username: '',
    password: '',
    email: ''
  })
  
  const handleRegister = () => {
    router.push('/home/login')
    console.log(registerForm.value)
  }
  
  const goToLogin = () => {
    router.push('/home/login')
  }
  </script>
  
  <style scoped>
  #home_paper {
    width: 80%;
    position: relative;
    height: 550px;
    left: 10%;
    border-radius: 10px;
    z-index: 1;
  }
  
  .register_input {
    width: 60%;
    height: 50px;
    position: relative;
    left: 20%;
    border: none;
    margin-top: 2%;
    background: transparent;
    border-bottom: 1px solid #103302;
    font-size: 18px;
    font-family: '宋体';
    transition: all 0.3s;
    z-index: 2;
  }
  
  .register_input:focus {
    outline: none;
    border-bottom: 1px solid #79b860;
  }
  
  .register_input::placeholder {
    color: #5a5a5a;
    opacity: 0.8;
  }
  
  .register_button {
    width: 60%;
    height: 50px;
    position: relative;
    top: 4%;
    left: 20%;
    margin-top: 4%;
    background: #79b860;
    border: none;
    font-size: 18px;
    font-family: '宋体';
    transition: all 0.3s;
    z-index: 2;
  }
  
  .register_button:hover {
    background: #2f6818;
  }
  
  .login_link {
    position: relative;
    left: 20%;
    top: 0%;
    margin-top: 2%;
    background: none;
    border: none;
    font-size: 15px;
    color: #666;
    font-family: '宋体';
    transition: all 0.3s;
    padding: 10px 0;
  }
  
  .login_link:hover {
    color: #79b860;
    background: none;
  }
  </style>