<template>
    <el-container class="main-container">
      <!-- 左侧导航栏 -->
      <el-aside width="200px" class="sidebar">
        <div class="logo">环境管理系统</div>
        <el-menu
          active-text-color="#fff"
          background-color="#65a298"
          class="nav-menu"
          default-active="1"
          text-color="#fff"
        >
          <el-menu-item @click="router.push('/manerge')" index="1">
            <template #title>
              <span>环境资讯分类管理</span>
            </template>
          </el-menu-item>
          <el-menu-item @click="router.push('/manerge/histroy')" index="2">
            <template #title>
              <span>历史环境数据管理</span>
            </template>
          </el-menu-item>
          <el-menu-item @click="router.push('/manerge/dataType')" index="3">
            <template #title>
              <span>环境数据类型管理</span>
            </template>
          </el-menu-item>
        </el-menu>
      </el-aside>
  
      <!-- 右侧主内容区 -->
      <el-container>
        <el-main class="main-content">
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </template>
  
  <script setup>
    import { ref } from "vue";
    import { useRouter } from "vue-router";
    const router = useRouter();
  </script>
  
  <style scoped>
  .main-container {
    height: 100vh;
  }
  
  .sidebar {
    background-color: #65a298;
  }
  
  .logo {
    height: 60px;
    line-height: 60px;
    color: #fff;
    text-align: center;
    font-size: 18px;
    font-weight: bold;
    background-color: #559189;
  }
  
  .nav-menu {
    border-right: none;
  }
  
  .nav-menu.el-menu {
    background-color: #65a298;
  }
  
  .nav-menu.el-menu-item {
    transition: all 0.3s;
  }
  
  .nav-menu.el-menu-item:hover {
    background-color: #78b0a6 !important;
  }
  
  .nav-menu.el-menu-item.is-active {
    background-color: #559189 !important;
  }
  
  .main-content {
    padding: 20px;
    background-color: #f5f7fa;
    height: calc(100vh - 60px);
  }
  </style>
  
  <style>
  /* 全局覆盖滚动条样式 */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }
  
  ::-webkit-scrollbar-track {
    background: #f1f1f1;
  }
  
  ::-webkit-scrollbar-thumb {
    background: #c1c1c1;
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: #a8a8a8;
  }
  </style>