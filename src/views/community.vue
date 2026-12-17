<template>
  <back></back>
  <div id="communityContainer">
    <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')"  id="navTitle">环保聚合平台活动平台</div>
        <div class="NavElement" @click="router.push('/community')">社区大厅</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement" @click="router.push('/myself')">个人中心</div>
                <!-- 搜索框区域 -->
                <div class="NavElement navOut search-box">
          <el-input 
            v-model="searchKey"
            placeholder="在社区里面搜..."
            clearable
          >
            <template #prefix>
              <el-icon class="search-icon"><Search /></el-icon>
            </template>
          </el-input>
        </div>
      </div>

    <div class="community-main">
      <el-row :gutter="20">
        <!-- 主内容区 -->
        <el-col :md="16" :sm="24">
          <!-- 发帖入口 -->
          <div class="post-card">
            <el-input
              placeholder="分享你的环保经验或提问..."
              @click="openEditor('topic')"
            />
            <div class="quick-actions">
              <el-button @click="openEditor('topic')" type="primary" text>
                <template #icon><el-icon><EditPen /></el-icon></template>
                发起讨论
              </el-button>
              <el-button @click="openEditor('knowledge')" type="success" text>
                <template #icon><el-icon><Notebook /></el-icon></template>
                分享知识
              </el-button>
            </div>
          </div>

          <!-- 内容筛选 -->
          <div class="filter-bar">
            <el-radio-group v-model="filterType">
              <el-radio-button label="new">最新</el-radio-button>
              <el-radio-button label="hot">热门</el-radio-button>
              <el-radio-button label="follow">关注</el-radio-button>
            </el-radio-group>
            <el-select 
              v-model="selectedTag" 
              placeholder="选择分类"
              style="width: 160px"
            >
              <el-option
                v-for="tag in tags"
                :key="tag.value"
                :label="tag.label"
                :value="tag.value"
              />
            </el-select>
          </div>

          <!-- 内容列表 -->
          <div class="content-list">
            <template v-if="currentList.length > 0">
              <div 
                v-for="item in currentList"
                :key="item.id"
                class="content-item"
              >
                <div class="item-main">
                  <el-avatar :size="40" :src="item.author.avatar" />
                  <div class="item-content">
                    <div class="meta-info">
                      <span class="author">{{ item.author.name }}</span>
                      <el-tag 
                        v-for="tag in item.tags" 
                        :key="tag"
                        size="small"
                        type="success"
                      >
                        {{ tag }}
                      </el-tag>
                      <span class="time">{{ formatTime(item.time) }}</span>
                    </div>
                    <h3 class="title" @click="viewDetail(item)">
                      {{ item.title }}
                    </h3>
                    <div class="body" v-html="item.content"></div>
                    <div class="actions">
                      <el-button 
                        :type="item.liked ? 'danger' : 'info'" 
                        size="small"
                        @click="toggleLike(item)"
                      >
                        <el-icon><Good /></el-icon>
                        {{ item.likes }}
                      </el-button>
                      <el-button 
                        type="primary" 
                        size="small"
                        @click="viewDetail(item)"
                      >
                        <el-icon><ChatLineRound /></el-icon>
                        {{ item.comments }}
                      </el-button>
                      <el-button 
                        v-if="item.type === 'knowledge'"
                        type="warning"
                        size="small"
                      >
                        <el-icon><Star /></el-icon>
                        收藏
                      </el-button>
                    </div>
                  </div>
                </div>
              </div>
            </template>
            <el-empty v-else description="暂无相关内容" />
          </div>
        </el-col>

        <!-- 侧边栏 -->
        <el-col :md="8" :sm="24">
          <div class="side-card">
            <h3 class="side-title">热门话题</h3>
            <div class="hot-topics">
              <div 
                v-for="topic in hotTopics"
                :key="topic.id"
                class="topic-item"
              >
                <span class="order">{{ topic.order }}</span>
                <span class="title">{{ topic.title }}</span>
                <span class="heat">{{ topic.heat }}℃</span>
              </div>
            </div>

            <h3 class="side-title">推荐关注</h3>
            <div class="recommend-users">
              <div 
                v-for="user in recommendUsers"
                :key="user.id"
                class="user-item"
              >
                <el-avatar :size="36" :src="user.avatar" />
                <div class="user-info">
                  <div class="name">{{ user.name }}</div>
                  <div class="bio">{{ user.bio }}</div>
                </div>
                <el-button 
                  size="small"
                  :type="user.followed ? 'info' : 'primary'"
                  @click="toggleFollow(user)"
                >
                  {{ user.followed ? '已关注' : '关注' }}
                </el-button>
              </div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <!-- 内容编辑器 -->
    <el-dialog 
      v-model="showEditor" 
      :title="editorTitle"
      width="800px"
    >
      <el-form :model="editorContent">
        <el-form-item label="标题" required>
          <el-input v-model="editorContent.title" />
        </el-form-item>
        <el-form-item label="分类" required>
          <el-select v-model="editorContent.tags" multiple>
            <el-option
              v-for="tag in tags"
              :key="tag.value"
              :label="tag.label"
              :value="tag.value"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="内容" required>
          <el-input
            v-model="editorContent.content"
            type="textarea"
            :rows="8"
            placeholder="请输入详细内容（支持Markdown语法）"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEditor = false">取消</el-button>
        <el-button type="primary" @click="submitContent">发布</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import back from '@/scene/back.vue'
const router = useRouter()

// 处理导航标签切换
const handleTabChange = (key: string) => {
  activeTab.value = key

}

// 查看详情跳转
const viewDetail = (item: CommunityItem) => {
  router.push({
    path: `/community/post/${item.id}`,
    query: {
      type: item.type
    }
  })
}
import { ref, computed } from 'vue'
import {
  EditPen,
  Notebook,
  ChatLineRound,
  Star
} from '@element-plus/icons-vue'

interface CommunityItem {
  id: number
  type: 'topic' | 'knowledge'
  title: string
  content: string
  tags: string[]
  author: {
    id: number
    name: string
    avatar: string
  }
  time: Date
  likes: number
  liked: boolean
  comments: number
}

const activeTab = ref('forum')
const filterType = ref('new')
const selectedTag = ref('')
const showEditor = ref(false)
const editorType = ref<'topic' | 'knowledge'>('topic')

// 模拟数据
const tags = ref([
  { label: '垃圾分类', value: 'waste' },
  { label: '节能技巧', value: 'energy' },
  { label: '生态保护', value: 'eco' },
  { label: '环保政策', value: 'policy' }
])

const communityList = ref<CommunityItem[]>([
  {
    id: 1,
    type: 'topic',
    title: '如何处理过期药品最环保？',
    content: '家里有过期药品应该怎么处理？直接扔垃圾桶会不会污染环境？',
    tags: ['waste'],
    author: {
      id: 101,
      name: '环保达人',
      avatar: '/src/assets/img/avatars/1.png'
    },
    time: new Date('2024-03-15 09:30'),
    likes: 45,
    liked: false,
    comments: 12
  },
  {
    id: 2,
    type: 'knowledge',
    title: '家庭节水十大妙招',
    content: '1. 安装节水型水龙头...',
    tags: ['energy'],
    author: {
      id: 102,
      name: '节水专家',
      avatar: '/src/assets/img/avatars/2.png'
    },
    time: new Date('2024-03-16 14:20'),
    likes: 89,
    liked: true,
    comments: 24
  }
])

const hotTopics = ref([
  { id: 1, order: 1, title: '塑料回收注意事项', heat: 328 },
  { id: 2, order: 2, title: '新能源车环保性讨论', heat: 295 }
])

const recommendUsers = ref([
  {
    id: 201,
    name: '绿色生活家',
    avatar: '/src/assets/img/avatars/3.png',
    bio: '专注可持续生活方式',
    followed: false
  }
])

// 计算属性
const currentList = computed(() => {
  return communityList.value.filter(item => {
    if (selectedTag.value && !item.tags.includes(selectedTag.value)) return false
    return true
  }).sort((a, b) => {
    if (filterType.value === 'hot') return b.likes - a.likes
    return b.time.getTime() - a.time.getTime()
  })
})

const editorTitle = computed(() => {
  return editorType.value === 'topic' ? '发起讨论' : '分享知识'
})

const editorContent = computed(() => {
  return {
    title: '',
    tags: [],
    content: ''
  }
})




// 方法
const formatTime = (date: Date) => {
  return date.toLocaleString('zh-CN', { 
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const openEditor = (type: 'topic' | 'knowledge') => {
  editorType.value = type
  showEditor.value = true
}

const toggleLike = (item: CommunityItem) => {
  item.liked = !item.liked
  item.likes += item.liked ? 1 : -1
}

const toggleFollow = (user: any) => {
  user.followed = !user.followed
}

const submitContent = () => {
  // 提交逻辑
  showEditor.value = false
}
</script>

<style scoped>
#communityContainer {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
}

.community-nav {
  margin-bottom: 20px;
  border-bottom: 2px solid #e4e7ed;
}

.post-card {
    background-color: rgba(78, 99, 89, 0.637);
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.quick-actions {
  display: flex;
  gap: 15px;
  padding-top: 10px;
  border-top: 1px solid #eee;
}

.filter-bar {
  display: flex;
  gap: 15px;
  margin-bottom: 20px;
  padding: 10px 0;
}

.content-item {
    background-color: rgba(78, 99, 89, 0.322);
  padding: 20px;
  margin-bottom: 15px;
  border-radius: 12px;
  transition: transform 0.2s;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.content-item:hover {
  transform: translateX(3px);
}

.item-main {
  display: flex;
  gap: 15px;
}

.item-content {
  flex: 1;
}

.meta-info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #666;
  font-size: 14px;
}

.title {
  color: #2c6840;
  margin: 8px 0;
  font-size: 16px;
  font-weight: 600;
}

.body {
  color: #444;
  line-height: 1.6;
  margin: 10px 0;
}

.actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.side-card {
    background-color: rgba(78, 99, 89, 0.322);
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.05);
}

.hot-topics {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.topic-item {
  display: flex;
  align-items: center;
  padding: 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.topic-item:hover {
  background: #f8f9fa;
}

.recommend-users {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.user-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px;
}

.user-info {
  flex: 1;
}

.bio {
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