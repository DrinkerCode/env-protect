<template>
    <img id="home_paper" src="@/assets/img/home/login/loginPaper.png" alt="">
    <input class="login_input" v-model="loginForm.username" placeholder="请输入用户名"></input>
    <input class="login_input" type="password" v-model="loginForm.password" placeholder="请输入密码"></input>
    <el-button  type="primary" class="forget_button" @click="forget">忘记密码</el-button>
    <el-button  type="primary" class="login_button" @click="login">登录</el-button>

  </template>
  
  <script setup lang="ts">
    import router from '@/router';
import { ref } from 'vue'
    const loginForm = ref({
      username: '',
      password: ''
    })

    function login() {
        router.push('/article')
    }
    function forget() {
      router.push('/forget')
    }
  </script>
  
  <style scoped>
  #home_paper {
    width: 80%;
    position: relative;
    height: 550px;
    left: 10%;
    border-radius: 10px;
  }
  
  .login_input {
    width: 60%;
    height: 50px;
    position: relative;
    left: 20%;
    border: none;
    margin-top: 2%;
    background: none;
    border-bottom: 1px solid #103302;
    font-size: 18px;
    font-family: '宋体';
    transition: all 0.3s;
  }
  .login_input:focus {
    outline: none;
    border-bottom: 1px solid #79b860;
  }
  .login_button {
    width: 60%;
    height: 50px;
    position: relative;
    top: 4%;
    left: 20%;
    margin-top: 2%;
    background: #79b860;
    border: none;
    font-size: 18px;
    font-family: '宋体';
    transition: all 0.3s;
  }
  .login_button:hover{
    background: #2f6818;
  }
  .forget_button{
    position: relative;
    left: 20%;
    top: 2%;
    margin-top: 8%;
    background:none;
    border: none;
    font-size: 15px;
    color: black;
    font-family: '宋体';
    transition: all 0.3s;
  }
  .forget_button:hover{
    background: none;
  }
  </style>