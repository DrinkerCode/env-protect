<template>
    <back></back>
    <div id="postContainer">
      <div id="topNav">
        <img class="NavElement" @click="router.push('/')" id="logo" src="@/assets/img/home/logo.png" alt="">
        <div class="NavElement" @click="router.push('/')" id="navTitle">环保聚合平台活动平台</div>
        <div class="NavElement" @click="router.push('/community')">社区大厅</div>
        <div class="NavElement navOut" @click="router.go(-1)">退出</div>
        <div class="NavElement" @click="router.push('/myself')">个人中心</div>
      </div>
  
      <div class="post-main">
        <el-row :gutter="20">
          <!-- 主内容区 -->
          <el-col :md="16" :sm="24">
            <!-- 帖子主体 -->
            <div class="post-card">
              <div class="post-header">
                <el-avatar :size="48" :src="postData.author.avatar" />
                <div class="author-info">
                  <div class="author-name">{{ postData.author.name }}</div>
                  <div class="post-meta">
                    <span class="time">{{ formatTime(postData.time) }}</span>
                    <el-tag
                      v-for="tag in postData.tags"
                      :key="tag"
                      size="small"
                      type="success"
                    >
                      {{ tag }}
                    </el-tag>
                  </div>
                </div>
                <div class="post-actions">
                  <el-button 
                    :type="postData.liked ? 'danger' : 'info'" 
                    @click="toggleLike(postData)"
                  >
                    <el-icon><Goods /></el-icon>
                    {{ postData.likes }}
                  </el-button>
                  <el-button 
                    v-if="postData.type === 'knowledge'"
                    type="warning"
                  >
                    <el-icon><Star /></el-icon>
                    收藏
                  </el-button>
                </div>
              </div>
  
              <h1 class="post-title">{{ postData.title }}</h1>
              <div class="post-content" v-html="markedContent"></div>
  
              <!-- 评论统计 -->
              <div class="comment-header">
                <el-icon><ChatLineRound /></el-icon>
                <span>共 {{ postData.comments }} 条评论</span>
              </div>
            </div>
  
            <!-- 评论列表 -->
            <div class="comment-list">
              <div 
                v-for="comment in comments"
                :key="comment.id"
                class="comment-item"
              >
                <el-avatar :size="36" :src="comment.author.avatar" />
                <div class="comment-content">
                  <div class="comment-meta">
                    <span class="author">{{ comment.author.name }}</span>
                    <span class="time">{{ formatTime(comment.time) }}</span>
                  </div>
                  <div class="comment-body">{{ comment.content }}</div>
                  <div class="comment-actions">
                    <el-button 
                      :type="comment.liked ? 'danger' : 'info'" 
                      size="small"
                      @click="toggleCommentLike(comment)"
                    >
                      <el-icon><Goods /></el-icon>
                      {{ comment.likes }}
                    </el-button>
                  </div>
                </div>
              </div>
            </div>
  
            <!-- 发表评论 -->
            <div class="comment-editor">
              <el-input
                v-model="newComment"
                :rows="3"
                type="textarea"
                placeholder="写下你的评论..."
                resize="none"
              />
              <div class="editor-actions">
                <el-button 
                  type="primary" 
                  @click="submitComment"
                  :disabled="!newComment.trim()"
                >
                  发表评论
                </el-button>
              </div>
            </div>
          </el-col>
  
          <!-- 侧边栏 -->
          <el-col :md="8" :sm="24">
            <div class="side-card">
              <h3 class="side-title">相关帖子</h3>
              <div class="related-posts">
                <div 
                  v-for="post in relatedPosts"
                  :key="post.id"
                  class="post-item"
                  @click="viewDetail(post)"
                >
                  <div class="post-title">{{ post.title }}</div>
                  <div class="post-meta">
                    <span class="author">{{ post.author.name }}</span>
                    <span class="likes">
                      <el-icon><Goods /></el-icon>
                      {{ post.likes }}
                    </span>
                  </div>
                </div>
              </div>
  
              <h3 class="side-title">热门讨论</h3>
              <div class="hot-comments">
                <div 
                  v-for="comment in hotComments"
                  :key="comment.id"
                  class="hot-comment"
                >
                  <div class="content">{{ comment.content }}</div>
                  <div class="meta">
                    <span class="author">{{ comment.author.name }}</span>
                    <span class="likes">{{ comment.likes }} 赞</span>
                  </div>
                </div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { useRoute, useRouter } from 'vue-router'
  import { computed, ref } from 'vue'
  import { marked } from 'marked'
  import back from '@/scene/back.vue'
  import {
    ChatLineRound,
    Goods,
    Star
  } from '@element-plus/icons-vue'
  
  const router = useRouter()
  const route = useRoute()
  
  interface PostData {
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
  
  // 模拟数据
  const postData = ref<PostData>({
    id: Number(route.params.id),
    type: 'topic',
    title: '如何处理过期药品最环保？',
    content: '家里有过期药品应该怎么处理？直接扔垃圾桶会不会污染环境？',
    tags: ['垃圾分类'],
    author: {
      id: 101,
      name: '环保达人',
      avatar: '/src/assets/img/avatars/1.png'
    },
    time: new Date('2024-03-15 09:30'),
    likes: 45,
    liked: false,
    comments: 12
  })
  
  const comments = ref([
    {
      id: 1,
      content: '可以送到社区的有害垃圾回收点',
      author: {
        id: 102,
        name: '社区小助手',
        avatar: '/src/assets/img/avatars/2.png'
      },
      time: new Date('2024-03-15 10:00'),
      likes: 8,
      liked: false
    }
  ])
  
  // 计算属性
  const markedContent = computed(() => {
    return marked(postData.value.content)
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
  
  const toggleLike = (post: PostData) => {
    post.liked = !post.liked
    post.likes += post.liked ? 1 : -1
  }
  
  const toggleCommentLike = (comment: any) => {
    comment.liked = !comment.liked
    comment.likes += comment.liked ? 1 : -1
  }
  
  const newComment = ref('')
  const submitComment = () => {
    if (!newComment.value.trim()) return
    
    comments.value.unshift({
      id: Date.now(),
      content: newComment.value,
      author: {
        id: 1001,
        name: '当前用户',
        avatar: '/src/assets/img/avatars/default.png'
      },
      time: new Date(),
      likes: 0,
      liked: false
    })
    postData.value.comments++
    newComment.value = ''
  }
  import { onMounted } from 'vue'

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
// 新增模拟数据
const relatedPosts = ref<CommunityItem[]>([
  {
    id: 3,
    type: 'knowledge',
    title: '药品回收的正确方式',
    content: '详细说明过期药品的回收流程...',
    tags: ['垃圾分类'],
    author: {
      id: 103,
      name: '环保卫士',
      avatar: '/src/assets/img/avatars/3.png'
    },
    time: new Date('2024-03-17 10:00'),
    likes: 32,
    liked: false,
    comments: 8
  }
])

const hotComments = ref([
  {
    id: 2,
    content: '有些药店可以回收过期药品，建议先电话咨询',
    author: {
      id: 104,
      name: '健康顾问',
      avatar: '/src/assets/img/avatars/4.png'
    },
    time: new Date('2024-03-15 11:30'),
    likes: 15,
    liked: false
  }
])

// 新增详情查看方法
const viewDetail = (post) => {
  router.push({
    path: `/community/post/${post.id}`,
    query: {
      type: post.type
    }
  })
}

// 初始化加载数据
onMounted(() => {
  // 这里可以添加实际的数据加载逻辑
  loadRelatedPosts()
  loadHotComments()
})

const loadRelatedPosts = () => {
  // 模拟加载相关帖子
  relatedPosts.value = [
    ...relatedPosts.value,
    {
      id: 4,
      type: 'topic',
      title: '有害垃圾处理指南',
      content: '包含各类有害垃圾的处理方式...',
      tags: ['垃圾分类'],
      author: {
        id: 105,
        name: '环保学院',
        avatar: '/src/assets/img/avatars/5.png'
      },
      time: new Date('2024-03-18 09:00'),
      likes: 67,
      liked: false,
      comments: 18
    }
  ]
}

const loadHotComments = () => {
  // 模拟加载热门评论
  hotComments.value = [
    ...hotComments.value,
    {
      id: 3,
      content: '推荐使用官方发布的回收点查询小程序',
      author: {
        id: 106,
        name: '数字助手',
        avatar: '/src/assets/img/avatars/6.png'
      },
      time: new Date('2024-03-16 15:00'),
      likes: 23,
      liked: false
    }
  ]
}
  </script>
  
  <style scoped>
  #postContainer {
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    background-color: rgba(168, 166, 170, 0.26);
    backdrop-filter: blur(10px);
    overflow: scroll;
  }
  
  .post-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
  }
  
  .post-card {
    background-color: rgba(78, 99, 89, 0.637);
    padding: 24px;
    border-radius: 12px;
    margin-bottom: 20px;
  }
  
  .post-header {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 24px;
  }
  
  .author-info {
    flex: 1;
  }
  
  .author-name {
    font-weight: 600;
    color: #2c6840;
    margin-bottom: 4px;
  }
  
  .post-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #666;
    font-size: 14px;
  }
  
  .post-title {
    color: #2c3e50;
    font-size: 24px;
    margin: 0 0 20px 0;
  }
  
  .post-content {
    line-height: 1.8;
    color: #444;
    margin-bottom: 30px;
  }
  
  .comment-header {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #2c6840;
    font-size: 18px;
    margin: 30px 0 20px;
  }
  
  .comment-list {
    margin-top: 20px;
  }
  
  .comment-item {
    display: flex;
    gap: 16px;
    padding: 16px;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    margin-bottom: 12px;
  }
  
  .comment-content {
    flex: 1;
  }
  
  .comment-meta {
    color: #666;
    font-size: 14px;
    margin-bottom: 6px;
  }
  
  .comment-body {
    line-height: 1.6;
    color: #444;
  }
  
  .comment-actions {
    margin-top: 8px;
  }
  
  .comment-editor {
    margin-top: 30px;
  }
  
  .editor-actions {
    margin-top: 12px;
    text-align: right;
  }
  
  .side-card {
    background-color: rgba(78, 99, 89, 0.322);
    padding: 20px;
    border-radius: 12px;
  }
  
  .related-posts {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  
  .post-item {
    padding: 12px;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    cursor: pointer;
    transition: transform 0.2s;
  }
  
  .post-item:hover {
    transform: translateX(3px);
  }
  
  .hot-comments {
    margin-top: 20px;
  }
  
  .hot-comment {
    padding: 12px;
    background-color: rgba(255, 255, 255, 0.9);
    border-radius: 8px;
    margin-bottom: 10px;
  }
  
  /* 保持顶部导航样式与社区列表页一致 */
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