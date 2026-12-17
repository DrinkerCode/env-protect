<template>
    <back></back>
    <div id="activityDetail">
        <el-button 
      class="back-button" 
      icon="el-icon-arrow-left" 
      @click="goBack">
        </el-button>
      <div class="cover-section">
        <el-image 
          :src="activity.cover" 
          class="activity-cover"
          fit="cover"
        />
        <div class="cover-overlay">
          <h1 class="activity-title">{{ activity.title }}</h1>
          <div class="activity-status">
            <el-tag :type="statusTypeMap[activity.status]" effect="dark">
              {{ activity.status }}
            </el-tag>
            <span class="participants-count">
              <el-icon><User /></el-icon>
              已报名 {{ activity.signedUp }}/{{ activity.totalQuota }} 人
            </span>
          </div>
        </div>
      </div>
  
      <!-- 主体内容 -->
      <div class="detail-container">
        <el-row :gutter="30">
          <!-- 左侧主内容 -->
          <el-col :md="16" :sm="24">
            <div class="detail-card">
              <h2 class="section-title"><el-icon><InfoFilled /></el-icon> 活动详情</h2>
              <div class="activity-content" v-html="activity.content"></div>
  
              <h2 class="section-title"><el-icon><Clock /></el-icon> 活动流程</h2>
              <el-timeline>
                <el-timeline-item
                  v-for="(step, index) in activity.schedule"
                  :key="index"
                  :timestamp="step.time"
                  placement="top"
                >
                  {{ step.description }}
                </el-timeline-item>
              </el-timeline>
            </div>
          </el-col>
  
          <!-- 右侧侧边栏 -->
          <el-col :md="8" :sm="24">
            <div class="side-card">
              <!-- 基本信息 -->
              <div class="info-group">
                <h3><el-icon><Calendar /></el-icon> 活动时间</h3>
                <p>{{ formatDateTime(activity.time) }}</p>
              </div>
              
              <div class="info-group">
                <h3><el-icon><Location /></el-icon> 活动地点</h3>
                <p>{{ activity.location }}</p>
                <el-button 
                  type="primary" 
                  link
                  @click="openMap(activity.location)"
                >
                  查看地图
                </el-button>
              </div>
  
              <div class="info-group">
                <h3><el-icon><User /></el-icon> 组织方</h3>
                <p>{{ activity.organizer }}</p>
                <p class="contact-info">
                  <el-icon><Phone /></el-icon>
                  {{ activity.contact }}
                </p>
              </div>
  
              <!-- 报名操作 -->
              <div class="action-section">
                <el-button 
                  v-if="activity.status === '报名中'"
                  type="success" 
                  size="large"
                  class="signup-btn"
                  @click="handleSignup"
                  :disabled="isSignedUp"
                >
                  {{ isSignedUp ? '已报名' : '立即报名' }}
                </el-button>
                
                <el-button
                  v-else
                  type="info"
                  size="large"
                  disabled
                >
                  {{ activity.status === '进行中' ? '活动进行中' : '活动已结束' }}
                </el-button>
  
                <p class="deadline-tip">
                  报名截止：{{ formatDate(activity.deadline) }}
                </p>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
  
      <!-- 报名对话框 -->
      <el-dialog v-model="showSignupDialog" title="活动报名">
        <el-form :model="signupForm" label-width="80px">
          <el-form-item label="姓名" required>
            <el-input v-model="signupForm.name" />
          </el-form-item>
          <el-form-item label="手机号" required>
            <el-input v-model="signupForm.phone" />
          </el-form-item>
          <el-form-item label="备注">
            <el-input 
              v-model="signupForm.notes"
              type="textarea"
              :rows="3"
              placeholder="特殊需求或其他说明"
            />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showSignupDialog = false">取消</el-button>
          <el-button type="primary" @click="submitSignup">确认报名</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, computed, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import { ElMessage,ElMessageBox } from 'element-plus'
  import back from '@/scene/back.vue'
  import { useRouter } from 'vue-router'
  const router = useRouter()
  const goBack = () => {
  router.go(-1)  // Go back to the previous page
}
  import { 
    Calendar,
    Location,
    User,
    Phone,
    Clock,
    InfoFilled
  } from '@element-plus/icons-vue'
  
  interface ActivityDetail {
    id: number
    title: string
    cover: string
    content: string
    time: Date
    deadline: Date
    location: string
    status: '报名中' | '进行中' | '已结束'
    signedUp: number
    totalQuota: number
    organizer: string
    contact: string
    schedule: Array<{ time: string, description: string }>
  }
  
  const route = useRoute()
  const activityId = computed(() => Number(route.params.id))

  // 模拟活动数据
  const activity = ref<ActivityDetail>({
    id: 1,
    title: '城市绿洲植树行动',
    cover: '/src/assets/img/activity/zhishu.png',
    content: `
      <p>参与城市绿化建设，共同打造生态宜居环境：</p>
      <ul>
        <li>专业园艺师现场指导植树技巧</li>
        <li>提供全套植树工具和树苗</li>
        <li>参与可获得环保积分奖励</li>
      </ul>
    `,
    time: new Date('2024-03-20 09:00'),
    deadline: new Date('2024-03-18 18:00'),
    location: '朝阳区奥林匹克森林公园北园',
    status: '报名中',
    signedUp: 32,
    totalQuota: 50,
    organizer: '绿色北京环保组织',
    contact: '138-1234-5678',
    schedule: [
      { time: '08:30', description: '志愿者集合签到' },
      { time: '09:00', description: '活动开幕仪式' },
      { time: '09:30', description: '分组领取工具树苗' },
      { time: '12:00', description: '活动总结合影' }
    ]
  })
  
  const statusTypeMap = {
    '报名中': 'success',
    '进行中': 'warning',
    '已结束': 'info'
  }
  
  const isSignedUp = ref(false)
  const showSignupDialog = ref(false)
  const signupForm = ref({
    name: '',
    phone: '',
    notes: ''
  })
  
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-CN', { 
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  }
  
  const formatDateTime = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  
  const handleSignup = () => {
    if (isSignedUp.value) return
    showSignupDialog.value = true
  }
  
  const submitSignup = () => {
    if (signupForm.value.name && signupForm.value.phone) {
      activity.value.signedUp++
      isSignedUp.value = true
      showSignupDialog.value = false
      ElMessage.success('报名成功！')
    } else {
      ElMessage.error('请填写完整报名信息')
    }
  }
  
  const openMap = (location: string) => {
    window.open(`https://map.baidu.com/search/${encodeURIComponent(location)}`)
  }
  </script>
  
  <style scoped>
  #activityDetail {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
  }
  
  .cover-section {
    position: relative;
    height: 400px;
    overflow: hidden;
  }
  
  .activity-cover {
    width: 100%;
    height: 100%;
    filter: brightness(0.8);
  }
  
  .cover-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 30px;
    background: linear-gradient(transparent, rgba(0,0,0,0.7));
    color: white;
  }
  
  .activity-title {
    font-size: 2.5rem;
    margin-bottom: 15px;
  }
  
  .activity-status {
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  .participants-count {
    display: flex;
    align-items: center;
    font-size: 16px;
  }
  
  .detail-container {
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 20px;
  }
  
  .detail-card, .side-card {
    background: white;
    border-radius: 12px;
    padding: 30px;
    margin-bottom: 30px;
    box-shadow: 0 2px 12px rgba(0,0,0,0.08);
  }
  
  .section-title {
    color: #2c6840;
    font-size: 1.4rem;
    margin: 25px 0 15px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .activity-content {
    line-height: 1.8;
    font-size: 15px;
  }
  
  .info-group {
    margin-bottom: 25px;
  }
  
  .info-group h3 {
    color: #4a4a4a;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  
  .contact-info {
    color: #666;
    margin-top: 8px;
  }
  
  .action-section {
    margin-top: 30px;
    text-align: center;
  }
  
  .signup-btn {
    width: 100%;
    height: 50px;
    font-size: 18px;
  }
  
  .deadline-tip {
    color: #f56c6c;
    margin-top: 15px;
    font-size: 14px;
  }
  
  .el-timeline {
    margin-left: 20px;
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