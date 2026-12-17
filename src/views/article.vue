<template>
    <back></back>
    <div id="ArticleContent">
      <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')" id="navTitle">环保聚合平台资讯平台</div>
        <div class="NavElement" @click="router.push('/')">首页</div>
        <div class="NavElement" @click="router.push('/article')">要闻</div>
        <div class="NavElement" @click="router.push('/activity')">活动</div>
        <div class="NavElement" @click="router.push('/community')">社区</div>
        <div class="NavElement" @click="router.push('/data')">实时数据监控</div>
  
        <!-- 搜索框区域 -->
        <div class="NavElement navOut search-box">
          <el-input 
            v-model="searchKey"
            placeholder="搜索环保资讯"
            clearable
            @keyup.enter="handleSearch"
          >
            <template #prefix>
              <el-icon class="search-icon"><Search /></el-icon>
            </template>
          </el-input>
        </div>
  
        <div class="NavElement navOut" @click="router.push('/home')">退出</div>
        <div class="NavElement" @click="router.push('/myself')">个人中心</div>
        <div class="NavElement navOut">关于我们</div>
      </div>
  
      <!-- 轮播图区域 -->
      <el-carousel :autoplay="3000" trigger="click" height="550px">
        <el-carousel-item>
          <img class="home_paper" src="@/assets/img/home/paper.jpeg" alt="paper image">
        </el-carousel-item>
        <el-carousel-item>
          <img class="home_paper" src="@/assets/img/home/login/loginPaper.png" alt="login image">
        </el-carousel-item>
        <el-carousel-item>
          <img class="home_paper" src="@/assets/img/home/register/registerPaper.jpeg" alt="register image">
        </el-carousel-item>
      </el-carousel>

      <!-- 筛选和推送区域 -->
      <div class="filter-section">
        <div class="filter-group">
          <el-select 
            v-model="selectedTheme" 
            placeholder="选择主题" 
            clearable
            class="filter-item"
          >
            <el-option
              v-for="theme in themes"
              :key="theme"
              :label="theme"
              :value="theme"
            />
          </el-select>

          <el-select
            v-model="selectedRegion"
            placeholder="选择地区"
            clearable
            class="filter-item"
          >
            <el-option
              v-for="region in regions"
              :key="region"
              :label="region"
              :value="region"
            />
          </el-select>

          <el-select
            v-model="selectedUrgency"
            placeholder="紧急程度"
            clearable
            class="filter-item"
          >
            <el-option
              v-for="urgency in urgencyLevels"
              :key="urgency"
              :label="urgency"
              :value="urgency"
            />
          </el-select>

          <el-button 
            type="success" 
            @click="generatePush"
            class="push-btn"
          >
            <el-icon><Promotion /></el-icon>
            资讯推送
          </el-button>
        </div>
      </div>

      <!-- 推送资讯展示 -->
      <div v-if="showPush" class="push-section">
        <h3 class="push-title">
          <el-icon><Notification /></el-icon>
          推送资讯
        </h3>
        <div class="article-list">
          <div 
            v-for="article in pushArticles" 
            :key="'push-' + article.id"
            class="article-item push-item"
            @click="router.push(`/articleDetail`)"
          >
            <div class="article-header">
              <h3 class="article-title">{{ article.title }}</h3>
              <el-tag 
                :type="urgencyTagType(article.urgency)"
                class="urgency-tag"
              >
                {{ article.urgency }}级响应
              </el-tag>
            </div>
            <div class="article-tags">
              <el-tag
                v-for="tag in article.tags"
                :key="tag"
                :type="getTagType(tag)"
                effect="plain"
                class="tag"
                @click.stop="handleTagClick(tag)"
              >
                {{ tag }}
              </el-tag>
              <el-tag
                type="info"
                effect="plain"
                class="tag region-tag"
                @click.stop="selectedRegion = article.region"
              >
                <el-icon><Location /></el-icon>
                {{ article.region }}
              </el-tag>
            </div>
            <p class="article-content">{{ article.content }}</p>
            <div class="article-footer">
              <span class="publish-time">
                <el-icon><Clock /></el-icon>
                {{ formatDate(article.created_at) }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- 常规文章列表 -->
      <div class="article-list">
        <div 
          v-for="article in filteredArticles" 
          :key="article.id"
          class="article-item"
          @click="router.push(`/articleDetail`)"
        >
          <div class="article-header">
            <h3 class="article-title">{{ article.title }}</h3>
            <el-tag 
              :type="urgencyTagType(article.urgency)"
              class="urgency-tag"
            >
              {{ article.urgency }}级响应
            </el-tag>
          </div>
          <div class="article-tags">
            <el-tag
              v-for="tag in article.tags"
              :key="tag"
              :type="getTagType(tag)"
              effect="plain"
              class="tag"
              @click.stop="handleTagClick(tag)"
            >
              {{ tag }}
            </el-tag>
            <el-tag
              type="info"
              effect="plain"
              class="tag region-tag"
              @click.stop="selectedRegion = article.region"
            >
              <el-icon><Location /></el-icon>
              {{ article.region }}
            </el-tag>
          </div>
          <p class="article-content">{{ article.content }}</p>
          <div class="article-footer">
            <span class="publish-time">
              <el-icon><Clock /></el-icon>
              {{ formatDate(article.created_at) }}
            </span>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Search, Location, Clock, Promotion, Notification } from '@element-plus/icons-vue'
import router from '@/router'
import back from '@/scene/back.vue'
import dayjs from 'dayjs'

interface Article {
  id: number
  title: string
  content: string
  tags: string[]
  region: string
  urgency: string
  views: number
  created_at: Date
}

// 筛选相关状态
const searchKey = ref('')
const selectedTheme = ref('')
const selectedRegion = ref('')
const selectedUrgency = ref('')
const themes = ['垃圾分类', '节能减排', '生态保护', '政策法规']
const regions = ['全国', '华东地区', '华北地区', '华南地区']
const urgencyLevels = ['一般', '重要', '紧急']

// 推送相关状态
const showPush = ref(false)
const pushArticles = ref<Article[]>([])

// 文章数据（共9条）
const articleData = ref<Article[]>([
  {
    id: 1,
    title: '垃圾分类智能回收系统正式上线',
    content: '本市最新推出的智能垃圾分类回收系统已覆盖全市500个小区，通过AI识别技术实现精准分类...',
    tags: ['垃圾分类', '智能科技'],
    region: '华东地区',
    urgency: '重要',
    views: 2456,
    created_at: new Date('2024-03-15')
  },
  {
    id: 2,
    title: '生态环境部发布新规：加强工业污染治理',
    content: '新规要求重点行业企业必须在2025年前完成污染处理设施升级改造，未达标企业将面临停产整顿...',
    tags: ['政策法规', '生态保护'],
    region: '全国',
    urgency: '紧急',
    views: 3789,
    created_at: new Date('2024-03-16')
  },
  {
    id: 3,
    title: '新能源补贴政策调整公告',
    content: '2024年起新能源汽车购置补贴标准在2023年基础上退坡30%，同时加大充电基础设施投资...',
    tags: ['节能减排', '政策法规'],
    region: '全国',
    urgency: '一般',
    views: 1890,
    created_at: new Date('2024-03-17')
  },
  {
    id: 4,
    title: '长江流域生态修复工程启动',
    content: '总投资120亿元的长江生态修复工程正式启动，重点治理工业污染和农业面源污染...',
    tags: ['生态保护', '政策法规'],
    region: '全国',
    urgency: '重要',
    views: 1567,
    created_at: new Date('2024-03-18')
  },
  {
    id: 5,
    title: '碳中和示范区建设指南发布',
    content: '生态环境部发布碳中和示范区建设技术指南，明确六大核心指标...',
    tags: ['节能减排', '政策法规'],
    region: '全国',
    urgency: '一般',
    views: 2345,
    created_at: new Date('2024-03-19')
  },
  {
    id: 6,
    title: '电子废弃物回收补贴政策',
    content: '新版电子废弃物回收处理补贴标准出台，手机电脑等小型设备回收补贴提升20%...',
    tags: ['垃圾分类', '政策法规'],
    region: '华南地区',
    urgency: '重要',
    views: 1890,
    created_at: new Date('2024-03-20')
  },
  {
    id: 7,
    title: '海洋塑料污染治理白皮书',
    content: '国际环保组织发布海洋塑料污染治理报告，提出新型生物降解方案...',
    tags: ['生态保护', '垃圾分类'],
    region: '全国',
    urgency: '紧急',
    views: 2789,
    created_at: new Date('2024-03-21')
  },
  {
    id: 8,
    title: '绿色建筑评价标准更新',
    content: '住建部发布新版绿色建筑评价标准，新增碳足迹追踪要求...',
    tags: ['节能减排', '政策法规'],
    region: '华北地区',
    urgency: '一般',
    views: 1678,
    created_at: new Date('2024-03-22')
  },
  {
    id: 9,
    title: '野生动物保护法修订案通过',
    content: '全国人大通过野生动物保护法修订案，加强栖息地保护力度...',
    tags: ['生态保护', '政策法规'],
    region: '全国',
    urgency: '重要',
    views: 2103,
    created_at: new Date('2024-03-23')
  }
])

// 计算属性：过滤后的文章列表
const filteredArticles = computed(() => {
  return articleData.value.filter(article => {
    const matchesSearch = article.title.includes(searchKey.value) || 
                         article.content.includes(searchKey.value)
    const matchesTheme = selectedTheme.value ? 
                         article.tags.includes(selectedTheme.value) : true
    const matchesRegion = selectedRegion.value ? 
                         article.region === selectedRegion.value : true
    const matchesUrgency = selectedUrgency.value ? 
                         article.urgency === selectedUrgency.value : true
    return matchesSearch && matchesTheme && matchesRegion && matchesUrgency
  })
})

// 生成推送
const generatePush = () => {
  const shuffled = [...articleData.value].sort(() => Math.random() - 0.5)
  pushArticles.value = shuffled.slice(0, 3)
  showPush.value = true
  
  // 1小时后自动关闭
  setTimeout(() => {
    showPush.value = false
  }, 3600000)
}

// 标签类型映射
const getTagType = (tag: string) => {
  const typeMap: Record<string, string> = {
    '垃圾分类': 'success',
    '智能科技': 'info',
    '政策法规': 'danger',
    '生态保护': 'warning',
    '节能减排': ''
  }
  return typeMap[tag] || 'info'
}

// 紧急程度标签样式
const urgencyTagType = (urgency: string) => ({
  '一般': 'info',
  '重要': 'warning',
  '紧急': 'danger'
})[urgency]

// 日期格式化
const formatDate = (date: Date) => dayjs(date).format('YYYY-MM-DD HH:mm')

// 处理搜索
const handleSearch = () => {
  console.log('搜索关键词:', searchKey.value)
}

// 处理标签点击
const handleTagClick = (tag: string) => {
  if (themes.includes(tag)) {
    selectedTheme.value = tag
  } else if (regions.includes(tag)) {
    selectedRegion.value = tag
  }
}
</script>

<style scoped>
/* 原有样式 */
#ArticleContent {
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  background-color: rgba(168, 166, 170, 0.26);
  backdrop-filter: blur(10px);
  overflow: scroll;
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

#logo {
  height: 80%;
  width: auto;
  border-radius: 50%;
  margin-right: 20px;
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

.search-box :deep(.el-input__inner) {
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(78, 99, 89, 0.3);
  border-radius: 20px;
  color: #2c3e50;
  padding-left: 35px;
}

.search-icon {
  color: #79b860;
  font-size: 18px;
  margin-left: 8px;
}

.home_paper {
  width: 80%;
  position: relative;
  height: 550px;
  opacity: 1;
  left: 10%;
  border-radius: 10px;
}

.filter-section {
  max-width: 1200px;
  margin: 30px auto 20px;
  padding: 0 20px;
}

.filter-group {
  display: flex;
  gap: 15px;
  background: rgba(255, 255, 255, 0.9);
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.filter-item {
  flex: 1;
  max-width: 220px;
}

/* 文章列表样式 */
.article-list {
  max-width: 1200px;
  margin: 30px auto;
  padding: 0 20px;
}

.article-item {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  cursor: pointer;
}

.article-item:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.article-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.article-title {
  color: #2f6818;
  font-size: 20px;
  margin: 0;
  flex: 1;
  font-family: '宋体';
  border-left: 4px solid #79b860;
  padding-left: 10px;
}

.urgency-tag {
  margin-left: 15px;
  font-weight: bold;
}

.article-tags {
  margin-bottom: 12px;
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.tag {
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
}

.tag:hover {
  transform: translateY(-2px);
}

.region-tag {
  background: rgba(64, 158, 255, 0.1);
  border-color: rgba(64, 158, 255, 0.3);
}

.article-content {
  color: #666;
  font-size: 16px;
  line-height: 1.6;
  font-family: '宋体';
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  overflow: hidden;
  text-overflow: ellipsis;
  margin: 10px 0;
}

.article-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #888;
  font-size: 14px;
  margin-top: 15px;
  padding-top: 10px;
  border-top: 1px solid #eee;
}

.publish-time {
  display: flex;
  align-items: center;
  gap: 5px;
}

.el-icon {
  font-size: 14px;
}

/* 推送相关样式 */
.push-btn {
  margin-left: auto;
  padding: 12px 20px;
}

.push-section {
  max-width: 1200px;
  margin: 20px auto;
  padding: 15px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(102, 175, 94, 0.2);
}

.push-title {
  color: #2f6818;
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  padding-left: 10px;
}

.push-item {
  background: linear-gradient(135deg, #f8fff9 0%, #f0fdf4 100%);
  border: 1px solid #e1f3d8;
}

.push-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 16px rgba(102, 175, 94, 0.25);
}
</style>