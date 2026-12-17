<template>
    <back></back>
    <div id="ArticleDetail">

      <div id="topNav">
        <img class="NavElement" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')" id="navTitle">环保聚合平台资讯平台</div>
        <div class="NavElement" @click="router.push('/')">首页</div>
        <div class="NavElement" @click="router.push('/activity')">活动</div>
        <div class="NavElement" @click="router.push('/article')">要闻</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement" @click="router.push('/myself')">个人中心</div>
        
        <!-- 搜索框 -->
        <div class="NavElement navOut search-box">
          <el-input 
            v-model="searchKey"
            placeholder="搜索环保资讯"
            clearable
          >
            <template #prefix>
              <el-icon class="search-icon"><Search /></el-icon>
            </template>
          </el-input>
        </div>
  
        <div class="NavElement navOut" @click="router.push('/home')">退出</div>
        <div class="NavElement navOut">我的</div>
        <div class="NavElement navOut">关于我们</div>
      </div>
  
      <!-- 文章内容主体 -->
      <div class="detail-container" >
        <div class="article-header">
          <el-button 
            type="primary" 
            class="back-button"
            @click="router.back()"
          >
            <el-icon><ArrowLeft /></el-icon>
            返回列表
          </el-button>
          <h1 class="article-title">{{ currentArticle.title }}</h1>
          <div class="meta-info">
            <span class="publish-date">
              <el-icon><Calendar /></el-icon>
              发布日期：{{ formatDate(currentArticle.created_at) }}
            </span>
          </div>
        </div>
  
        <div class="article-content">
          <img 
            v-if="currentArticle.image" 
            :src="currentArticle.image" 
            class="article-cover"
            alt="文章封面"
          >
          <div class="content-text" v-html="currentArticle.content"></div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useRoute, useRouter } from 'vue-router'
  import { Search, ArrowLeft, Calendar } from '@element-plus/icons-vue'
  import back from '@/scene/back.vue'
  
  interface ArticleData {
    id: number
    title: string
    content: string
    created_at: Date
    image?: string
  }
  
  const router = useRouter()
  const searchKey = ref('')
  const currentArticle = ref<ArticleData>({
    id: 0,
    title: '',
    content: '',
    created_at: new Date()
  })
  
  // 模拟获取文章详情
  const fetchArticleDetail = (id: number) => {
    // 实际项目应替换为API调用
    const mockData: ArticleData = {
      id: 1,
      title: '城市垃圾分类新政解读',
      content: `<p>近日，我市正式发布《生活垃圾管理条例》
      《生活垃圾管理条例》正式实施：全民参与共建绿色家园
我市人大常委会昨日审议通过《生活垃圾管理条例》，将于2023年12月1日起正式施行。该条例创新性建立"四全"管理体系（全链条规范、全周期管控、全社会参与、全智能支撑），标志着我市生活垃圾治理进入法治化新阶段。
【分类标准精细化】
条例采用"四分法"明确分类标准：可回收物（蓝色容器）、厨余垃圾（绿色）、有害垃圾（红色）、其他垃圾（灰色）。特别新增电子废弃物、大件家具等特殊品类专项回收条款，要求物业小区设置至少3类智能回收箱，实现24小时自助投放。
【责任体系全覆盖】
建立"三级督导"机制：市级部门组建垃圾分类执法大队，街道设立环境督导员，社区配备分类指导员。创新"双罚则"制度，对个人混合投放最高处200元罚款，对物业企业未尽管理义务的，按日计罚最高10万元。同时设立"绿色积分"奖励，市民正确分类可兑换生活用品或抵扣物业费。
【智慧监管新突破】
依托"城市大脑"搭建生活垃圾全程追溯平台，为全市2.3万个分类收集点加装AI监控设备。通过扫码溯源、重量监测、图像识别等技术，实时生成各社区分类准确率排行榜。生态环境局局长透露，年内将上线"分类助手"微信小程序，提供语音查询、预约回收等便民服务。
【配套措施速递】
目前已在32个示范社区投放第四代智能回收站，配备自动称重、满溢报警、除臭杀菌等功能。市财政投入1.2亿元专项补贴，用于购置电动转运车和改造中转站。教育系统同步启动"家校社"联动工程，将垃圾分类纳入中小学必修实践课程。
市环科院专家指出，条例创新性建立"生产者责任延伸"制度，要求外卖平台采用环保包装并收取押金，预计可减少30%的一次性餐具使用。试点数据显示，朝阳社区通过"定时定点+误时补贴"模式，三个月内分类准确率从41%提升至82%。
随着首批500名督导员完成专业培训，我市垃圾分类"百日攻坚"行动即将启动。这场全民参与的绿色变革，正在重新定义城市文明的生态坐标。</p>
               <p>主要内容包括：</p>
               <ul>
                 <li>分类标准细化</li>
                 <li>投放时间规定</li>
                 <li>奖惩措施说明</li>
               </ul>`,
      created_at: new Date('2024-03-15'),
    }
    currentArticle.value = mockData
  }
  
  // 日期格式化
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    })
  }
  
  onMounted(() => {
    const articleId = parseInt('1')
    if (articleId) {
      fetchArticleDetail(articleId)
    }
  })
  </script>
  
  <style scoped>
  #ArticleDetail {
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
  .detail-container {
    max-width: 1200px;
    margin: 40px auto;
    padding: 0 20px;
  }
  
  .article-header {
    position: relative;
    margin-bottom: 40px;
  }
  
  .back-button {
    background: #79b860;
    border: none;
    padding: 10px 20px;
    margin-bottom: 20px;
    transition: all 0.3s;
  }
  
  .back-button:hover {
    background: #2f6818;
  }
  
  .article-title {
    color: #2f6818;
    font-size: 28px;
    line-height: 1.4;
    margin: 20px 0;
    padding-left: 15px;
    border-left: 6px solid #79b860;
  }
  
  .meta-info {
    color: #666;
    font-size: 14px;
    margin-top: 15px;
    padding-left: 20px;
  }
  
  .publish-date {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  
  .article-content {
    background: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    padding: 40px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
  
  .article-cover {
    width: 100%;
    max-height: 400px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 30px;
  }
  
  .content-text {
    font-size: 16px;
    line-height: 1.8;
    color: #333;
  }
  
  .content-text :deep(p) {
    margin: 1em 0;
  }
  
  .content-text :deep(ul) {
    padding-left: 2em;
    margin: 1em 0;
  }
  
  .content-text :deep(li) {
    margin: 0.5em 0;
  }
  </style>