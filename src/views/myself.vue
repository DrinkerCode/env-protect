<template>
    <back></back>
    <div id="userContainer">
      <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')" id="navTitle">环保聚合平台活动平台</div>
        <div class="NavElement" @click="router.push('/community')">社区大厅</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement navOut">个人中心</div>
      </div>
  
      <div class="user-main">
        <el-row :gutter="20">
          <!-- 左侧信息栏 -->
          <el-col :md="16" :sm="24">
            <!-- 用户信息卡 -->
            <div class="info-card">
              <div class="profile-header">
                <el-avatar :size="80" src="/src/assets/img/avatars/default.png" />
                <div class="profile-info">
                  <h2 class="username">{{ userInfo.name }}</h2>
                  <p class="email">{{ userInfo.email }}</p>
                  <el-button type="primary" @click="showEditDialog = true">
                    <el-icon><EditPen /></el-icon>
                    编辑资料
                  </el-button>
                </div>
              </div>
  
              <!-- 环保数据统计 -->
              <div class="stats-grid">
                <div class="stat-item">
                  <div class="stat-value">{{ stats.activityCount }}</div>
                  <div class="stat-label">参与活动</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">{{ stats.points }}</div>
                  <div class="stat-label">环保积分</div>
                </div>
                <div class="stat-item">
                  <div class="stat-value">{{ stats.posts }}</div>
                  <div class="stat-label">发布内容</div>
                </div>
              </div>
            </div>
  
            <!-- 活动时间线 -->
            <div class="timeline-card">
              <h3 class="section-title">最近活动</h3>
              <el-timeline>
                <el-timeline-item
                  v-for="(activity, index) in activities"
                  :key="index"
                  :timestamp="formatTime(activity.time)"
                >
                  <div class="activity-item">
                    <el-icon :color="activityTypeMap[activity.type].color">
                      <component :is="activityTypeMap[activity.type].icon" />
                    </el-icon>
                    <span class="activity-content">{{ activity.content }}</span>
                  </div>
                </el-timeline-item>
              </el-timeline>
            </div>
          </el-col>
  
          <!-- 右侧信息栏 -->
          <el-col :md="8" :sm="24">
            <div class="side-card">
              <h3 class="section-title">收藏的知识</h3>
              <div class="collection-list">
                <div 
                  v-for="item in collections"
                  :key="item.id"
                  class="collection-item"
                >
                  <div class="collection-content">
                    <h4 class="title">{{ item.title }}</h4>
                    <div class="meta">
                      <span class="author">{{ item.author }}</span>
                      <span class="time">{{ formatTime(item.time) }}</span>
                    </div>
                  </div>
                  <el-button 
                    type="danger" 
                    size="small"
                    @click="uncollect(item)"
                  >
                    取消收藏
                  </el-button>
                </div>
                <el-empty v-if="collections.length === 0" description="暂无收藏内容" />
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
  
      <!-- 编辑资料弹窗 -->
      <el-dialog v-model="showEditDialog" title="编辑资料" width="500px">
        <el-form :model="userInfo">
          <el-form-item label="用户名">
            <el-input v-model="userInfo.name" />
          </el-form-item>
          <el-form-item label="电子邮箱">
            <el-input v-model="userInfo.email" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showEditDialog = false">取消</el-button>
          <el-button type="primary" @click="saveProfile">保存</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { useRouter } from 'vue-router'
  import { ref } from 'vue'
  import back from '@/scene/back.vue'
  import {
    EditPen,
    Check,
    StarFilled,
    Clock
  } from '@element-plus/icons-vue'
  
  const router = useRouter()
  
  // 用户信息
  const userInfo = ref({
    name: '曹浩杰',
    email: '1234577@qq.com'
  })
  
  // 统计信息
  const stats = ref({
    activityCount: 12,
    points: 1560,
    posts: 8
  })
  
  // 活动时间线
  const activities = ref([
    {
      type: 'activity',
      content: '参加了西湖环保徒步活动',
      time: new Date('2024-03-18 09:00')
    },
    {
      type: 'post',
      content: '发布了「家庭节水十大妙招」',
      time: new Date('2024-03-17 14:30')
    }
  ])
  
  // 收藏内容
  const collections = ref([
    {
      id: 1,
      title: '垃圾分类标准手册',
      author: '环保局官方',
      time: new Date('2024-03-15 10:00')
    }
  ])
  
  const activityTypeMap = {
    activity: { icon: Check, color: '#67C23A' },
    post: { icon: StarFilled, color: '#E6A23C' },
    system: { icon: Clock, color: '#909399' }
  }
  
  // 控制弹窗
  const showEditDialog = ref(false)
  
  // 方法
  const formatTime = (date: Date) => {
    return date.toLocaleString('zh-CN', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const saveProfile = () => {
    showEditDialog.value = false
    // 这里可以添加保存到服务器的逻辑
  }
  
  const uncollect = (item: any) => {
    collections.value = collections.value.filter(c => c.id !== item.id)
  }
  </script>
  
  <style scoped>
  #userContainer {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
  }
  
  .user-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .info-card {
    background-color: rgba(78, 99, 89, 0.637);
    padding: 24px;
    border-radius: 12px;
    margin-bottom: 20px;
  }
  
  .profile-header {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 24px;
  }
  
  .profile-info {
    flex: 1;
  }
  
  .username {
    color: #2c6840;
    margin: 0 0 8px 0;
  }
  
  .email {
    color: #666;
    margin-bottom: 16px;
  }
  
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 24px;
  }
  
  .stat-item {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 16px;
    border-radius: 8px;
    text-align: center;
  }
  
  .stat-value {
    font-size: 24px;
    color: #2c6840;
    font-weight: 600;
    margin-bottom: 8px;
  }
  
  .stat-label {
    color: #666;
    font-size: 14px;
  }
  
  .timeline-card {
    background-color: rgba(78, 99, 89, 0.637);
    padding: 24px;
    border-radius: 12px;
  }
  
  .section-title {
    color: #2c6840;
    font-size: 18px;
    margin: 0 0 20px 0;
  }
  
  .activity-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px;
  }
  
  .collection-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    margin-bottom: 12px;
    transition: transform 0.2s;
  }
  
  .collection-item:hover {
    transform: translateX(3px);
  }
  
  .collection-content .title {
    color: #2c3e50;
    margin: 0 0 4px 0;
  }
  
  .collection-content .meta {
    color: #666;
    font-size: 12px;
  }
  
  #topNav {
    width: 100%;
    height: 50px;
    position: relative;
    background-color: rgba(78, 99, 89, 0.322);
    display: flex;
    align-items: center;
    padding: 0 20px;
  }
  .NavElement {
    font-family: '宋体';
    font-size: 16px;
    font-weight: 800;
    color: #2c3e50;
    padding: 0 15px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
  }
  
  .NavElement:hover {
    color: #ffffff;
    transform: translateY(-2px);
  }
  
  #navTitle {
    font-size: 20px;
    margin-right: 40px;
  }
  
  .search-box {
    margin-left: auto;
    width: 250px;
  }

    
  #logo {
    height: 80%;
    width: auto;
    border-radius: 50%;
    margin-right: 20px;
  }
  
  </style>