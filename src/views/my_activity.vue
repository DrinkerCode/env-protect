<template>
    <back></back>
    <div id="myActivityContent">
      <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')"  id="navTitle">环保聚合平台活动平台</div>
        <div class="NavElement" @click="router.push('/activity')">活动大厅</div>
        <div class="NavElement" @click="router.push('/my-activities')">我的活动</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement" @click="router.push('/myself')">个人中心</div>
      </div>
  
      <!-- 活动状态筛选 -->
      <div class="filter-container">
        <el-radio-group v-model="activeTab" @change="handleTabChange">
          <el-radio-button label="all">全部活动</el-radio-button>
          <el-radio-button label="ongoing">进行中</el-radio-button>
          <el-radio-button label="completed">已结束</el-radio-button>
        </el-radio-group>
      </div>
  
      <!-- 用户活动列表 -->
      <div class="user-activities">
        <template v-if="filteredActivities.length > 0">
          <div 
            v-for="activity in filteredActivities"
            :key="activity.id"
            class="activity-item"
          >
            <div class="activity-main">
              <div class="activity-status">
                <el-tag :type="getStatusType(activity.status)">{{ activity.status }}</el-tag>
                <span class="activity-time">{{ formatDate(activity.time) }}</span>
              </div>
              <h3 class="activity-title">{{ activity.title }}</h3>
              <div class="activity-meta">
                <span class="location"><el-icon><Location /></el-icon>{{ activity.location }}</span>
                <span class="participants">参与人数：{{ activity.signedUp }}人</span>
              </div>
            </div>
            
            <div class="activity-actions">
              <template v-if="activity.status === '报名中'">
                <el-button type="danger" @click="handleCancel(activity)">取消报名</el-button>
              </template>
              <template v-else-if="activity.status === '进行中'">
                <el-button type="primary" @click="handleCheckIn(activity)">签到打卡</el-button>
              </template>
              <template v-else>
                <el-button 
                  :type="activity.hasFeedback ? 'info' : 'success'" 
                  @click="handleFeedback(activity)"
                >
                  {{ activity.hasFeedback ? '查看反馈' : '提交反馈' }}
                </el-button>
              </template>
              <el-button @click="router.push(`/activity-detail`)">查看详情</el-button>
            </div>
          </div>
        </template>
        <div v-else class="empty-state">
          <el-empty description="暂无相关活动记录" />
        </div>
      </div>
  
      <!-- 反馈对话框 -->
      <el-dialog v-model="showFeedbackDialog" :title="feedbackTitle">
        <el-form :model="currentFeedback">
          <el-form-item label="活动评分" required>
            <el-rate 
              v-model="currentFeedback.rating"
              :colors="['#99A9BF', '#F7BA2A', '#FF9900']"
              :max="5"
            />
          </el-form-item>
          <el-form-item label="反馈内容">
            <el-input
              v-model="currentFeedback.content"
              type="textarea"
              :rows="4"
              placeholder="请分享您的活动体验和建议..."
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showFeedbackDialog = false">取消</el-button>
          <el-button type="primary" @click="submitFeedback">提交</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed } from 'vue'
  import { Location } from '@element-plus/icons-vue'
  import router from '@/router'
  import back from '@/scene/back.vue'
  import { ElMessage, ElMessageBox} from 'element-plus'
  
  interface UserActivity {
    id: number
    title: string
    time: Date
    location: string
    status: '报名中' | '进行中' | '已结束'
    signedUp: number
    hasFeedback: boolean
  }
  
  const activeTab = ref<'all' | 'ongoing' | 'completed'>('all')
  
  // 模拟用户活动数据
  const userActivities = ref<UserActivity[]>([
    {
      id: 1,
      title: '社区垃圾分类指导活动',
      time: new Date('2024-03-20 09:00'),
      location: '朝阳区绿色社区广场',
      status: '报名中',
      signedUp: 32,
      hasFeedback: false
    },
    {
      id: 2,
      title: '植树节特别活动',
      time: new Date('2024-03-12 08:30'),
      location: '海淀区西山森林公园',
      status: '进行中',
      signedUp: 98,
      hasFeedback: false
    },
    {
      id: 3,
      title: '河流清洁志愿活动',
      time: new Date('2024-02-28 10:00'),
      location: '通州区运河公园',
      status: '已结束',
      signedUp: 45,
      hasFeedback: true
    }
  ])
  
  const filteredActivities = computed(() => {
    return userActivities.value.filter(activity => {
      if (activeTab.value === 'all') return true
      if (activeTab.value === 'ongoing') return activity.status !== '已结束'
      return activity.status === '已结束'
    })
  })
  
  const showFeedbackDialog = ref(false)
  const currentFeedback = ref({
    activityId: 0,
    rating: 0,
    content: ''
  })
  
  const getStatusType = (status: string) => {
    switch(status) {
      case '报名中': return 'success'
      case '进行中': return 'warning'
      default: return 'info'
    }
  }
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const handleTabChange = (tab: string) => {
    console.log('切换活动状态:', tab)
  }
  
  const handleCancel = (activity: UserActivity) => {
    ElMessageBox.confirm('确定要取消报名该活动吗？', '取消确认', {
      confirmButtonText: '确定',
      cancelButtonText: '再想想'
    }).then(() => {
      userActivities.value = userActivities.value.filter(a => a.id !== activity.id)
      ElMessage.success('已取消报名')
    })
  }
  
  const handleCheckIn = (activity: UserActivity) => {
    ElMessage.success('签到成功！感谢参与')
  }
  
  const handleFeedback = (activity: UserActivity) => {
    currentFeedback.value = {
      activityId: activity.id,
      rating: 0,
      content: ''
    }
    showFeedbackDialog.value = true
  }
  
  const submitFeedback = () => {
    const activity = userActivities.value.find(a => a.id === currentFeedback.value.activityId)
    if (activity) {
      activity.hasFeedback = true
      ElMessage.success('反馈提交成功')
      showFeedbackDialog.value = false
    }
  }
  
  const feedbackTitle = computed(() => {
    const activity = userActivities.value.find(a => a.id === currentFeedback.value.activityId)
    return activity ? `活动反馈 - ${activity.title}` : '提交反馈'
  })
  </script>
  
  <style scoped>
  #myActivityContent {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
  }
  
  .filter-container {
    max-width: 1200px;
    margin: 20px auto;
    padding: 0 20px;
  }
  
  .user-activities {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .activity-item {
    background: white;
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
    transition: transform 0.3s ease;
  }
  
  .activity-item:hover {
    transform: translateX(5px);
  }
  
  .activity-main {
    flex: 1;
  }
  
  .activity-status {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-bottom: 12px;
  }
  
  .activity-time {
    color: #666;
    font-size: 14px;
  }
  
  .activity-title {
    color: #2f6818;
    font-size: 18px;
    margin: 8px 0;
  }
  
  .activity-meta {
    display: flex;
    gap: 25px;
    color: #666;
    font-size: 14px;
  }
  
  .activity-meta .el-icon {
    margin-right: 5px;
  }
  
  .activity-actions {
    display: flex;
    gap: 15px;
    margin-left: 30px;
  }
  
  .empty-state {
    margin-top: 50px;
    text-align: center;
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