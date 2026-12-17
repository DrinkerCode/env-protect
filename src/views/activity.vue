<template>
    <back></back>
    <div id="activityContent">
      <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement"  @click="router.push('/')" id="navTitle">环保聚合平台活动平台</div>
        <div class="NavElement" @click="router.push('/activity')">活动大厅</div>
        <div class="NavElement" @click="router.push('/my-activities')">我的活动</div>
        <div class="NavElement" v-if="isAdmin" @click="showPublishDialog = true">发布活动</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement navOut">个人中心</div>
      </div>
  
      <!-- 活动列表 -->
      <div class="activity-list">
        <div 
          v-for="activity in activities"
          :key="activity.id"
          class="activity-card"
        >
          <div class="card-header">
            <el-tag :type="getStatusType(activity.status)">{{ activity.status }}</el-tag>
            <h3>{{ activity.title }}</h3>
          </div>
          <div class="card-content">
            <div class="activity-info">
              <el-icon><Calendar /></el-icon>
              <span>{{ formatDate(activity.time) }}</span>
            </div>
            <div class="activity-info">
              <el-icon><Location /></el-icon>
              <span>{{ activity.location }}</span>
            </div>
            <p class="activity-desc">{{ activity.description }}</p>
            <div class="participants">
              已报名 {{ activity.signedUp }}/{{ activity.maxParticipants }}
            </div>
          </div>
          <div class="card-footer">
            <el-button 
              v-if="activity.status === '报名中'"
              type="success"
              @click="handleSignUp(activity)"
            >
              立即报名
            </el-button>
            <el-button 
              v-else
              disabled
            >
              活动已结束
            </el-button>
            <el-button @click="router.push(`/activity-detail`)">
              查看反馈
            </el-button>
          </div>
        </div>
      </div>
  
      <!-- 活动发布对话框 -->
      <el-dialog v-model="showPublishDialog" title="发布新活动">
        <el-form :model="newActivity" label-width="100px">
          <el-form-item label="活动标题" required>
            <el-input v-model="newActivity.title" />
          </el-form-item>
          <el-form-item label="活动时间" required>
            <el-date-picker
              v-model="newActivity.time"
              type="datetime"
              placeholder="选择日期时间"
            />
          </el-form-item>
          <el-form-item label="活动地点" required>
            <el-input v-model="newActivity.location" />
          </el-form-item>
          <el-form-item label="人数限制" required>
            <el-input-number 
              v-model="newActivity.maxParticipants"
              :min="1"
            />
          </el-form-item>
          <el-form-item label="活动描述" required>
            <el-input
              v-model="newActivity.description"
              type="textarea"
              :rows="4"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showPublishDialog = false">取消</el-button>
          <el-button type="primary" @click="publishActivity">发布</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue'
  import { Calendar, Location } from '@element-plus/icons-vue'
  import router from '@/router'
  import back from '@/scene/back.vue'
  import { ElMessageBox, ElMessage } from 'element-plus'
  
  interface Activity {
    id: number
    title: string
    description: string
    time: Date
    location: string
    status: '报名中' | '进行中' | '已结束'
    maxParticipants: number
    signedUp: number
  }
  
  const isAdmin = ref(true) // 根据实际权限获取
  const showPublishDialog = ref(false)
  const newActivity = ref({
    title: '',
    time: null,
    location: '',
    maxParticipants: 10,
    description: ''
  })
  
  // 模拟活动数据
  const activities = ref<Activity[]>([
    {
      id: 2,
      title: '社区垃圾分类指导活动',
      description: '组织志愿者进行垃圾分类现场指导...',
      time: new Date('2024-03-20 09:00'),
      location: '朝阳区绿色社区广场',
      status: '报名中',
      maxParticipants: 50,
      signedUp: 32
    },
    {
      id: 1,
      title: '植树节特别活动',
      description: '春季植树造林公益活动...',
      time: new Date('2024-03-12 08:30'),
      location: '海淀区西山森林公园',
      status: '进行中',
      maxParticipants: 100,
      signedUp: 98
    }
  ])
  
  const getStatusType = (status: string) => {
    switch(status) {
      case '报名中': return 'success'
      case '进行中': return 'warning'
      default: return 'info'
    }
  }
  
  const formatDate = (date: Date) => {
    return date.toLocaleString('zh-CN', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const handleSignUp = (activity: Activity) => {
    ElMessageBox.confirm('确认报名该活动吗？', '报名确认', {
      confirmButtonText: '确认',
      cancelButtonText: '取消'
    }).then(() => {
      // 调用报名接口
      activity.signedUp++
      ElMessage.success('报名成功')
    })
  }
  
  const publishActivity = () => {
    // 调用发布接口
    activities.value.unshift({
      id: Date.now(),
      ...newActivity.value,
      status: '报名中',
      signedUp: 0
    })
    showPublishDialog.value = false
    ElMessage.success('活动发布成功')
  }
  </script>
  
  <style scoped>
  #activityContent {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
  }
  
  .activity-list {
    max-width: 1200px;
    margin: 30px auto;
    padding: 0 20px;
  }
  
  .activity-card {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 20px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease;
  }
  
  .activity-card:hover {
    transform: translateY(-5px);
  }
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 20px;
  }

  .card-header h3 {
    color: #2f6818;
    font-size: 20px;
    margin: 0;
  }
  
  .activity-info {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #666;
    margin: 10px 0;
  }
  
  .activity-desc {
    color: #666;
    line-height: 1.6;
    margin: 15px 0;
  }
  
  .participants {
    color: #79b860;
    font-weight: bold;
    text-align: right;
  }
  
  .card-footer {
    display: flex;
    justify-content: flex-end;
    gap: 15px;
    margin-top: 20px;
  }
  
  .el-dialog {
    border-radius: 12px;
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