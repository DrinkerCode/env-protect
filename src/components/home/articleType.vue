<template>
    <div class="category-manage">
      <!-- 操作工具栏 -->
      <div class="operation-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>新增分类
        </el-button>
      </div>
  
      <!-- 数据表格 -->
      <el-table 
        :data="categories" 
        style="width: 100%"
        stripe
        row-key="id"
      >
        <el-table-column type="index" label="序号" width="60" />
        <el-table-column prop="name" label="分类名称" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'">
              {{ row.status ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" />
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button 
              size="small" 
              type="danger" 
              @click="handleDelete(row.id)"
            >删除</el-button>
          </template>
        </el-table-column>
      </el-table>
  
      <!-- 新增/编辑对话框 -->
      <el-dialog
        v-model="dialogVisible"
        :title="isEdit ? '编辑分类' : '新增分类'"
        width="500px"
      >
        <el-form 
          :model="formData" 
          :rules="rules" 
          ref="formRef"
          label-width="80px"
        >
          <el-form-item label="分类名称" prop="name">
            <el-input v-model="formData.name" />
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-switch v-model="formData.status" />
          </el-form-item>
        </el-form>
        
        <template #footer>
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="submitForm">确认</el-button>
        </template>
      </el-dialog>
    </div>
  </template>
  
  <script setup>
  import { ref, reactive } from 'vue'
  import { ElMessage, ElMessageBox } from 'element-plus'
  
  // 模拟数据
  const categories = ref([
    { 
      id: 1, 
      name: '一般', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
    { 
      id: 2, 
      name: '重要', 
      status: true,
      createTime: '2025-03-11 14:30'
    },
    { 
      id: 3, 
      name: '紧急', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
    { 
      id: 4, 
      name: '全国', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
        { 
      id: 5, 
      name: '华东地区', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
            { 
      id: 6, 
      name: '华北地区', 
      status: true,
      createTime: '2025-03-10 10:00'
    },

            { 
      id: 7, 
      name: '华南地区', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
            { 
      id: 8, 
      name: '垃圾分类', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
            { 
      id: 9, 
      name: '节能减排', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
            { 
      id: 10, 
      name: '生态保护', 
      status: true,
      createTime: '2025-03-10 10:00'
    },

            { 
      id: 11, 
      name: '政策法规', 
      status: true,
      createTime: '2025-03-10 10:00'
    },
  ])
  
  // 对话框相关
  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const formRef = ref(null)
  const formData = reactive({
    id: null,
    name: '',
    status: true
  })
  
  // 表单验证规则
  const rules = {
    name: [
      { required: true, message: '请输入分类名称', trigger: 'blur' }
    ]
  }
  
  // 新增操作
  const handleAdd = () => {
    isEdit.value = false
    Object.assign(formData, {
      id: null,
      name: '',
      status: true
    })
    dialogVisible.value = true
  }
  
  // 编辑操作
  const handleEdit = (row) => {
    isEdit.value = true
    Object.assign(formData, JSON.parse(JSON.stringify(row)))
    dialogVisible.value = true
  }
  
  // 提交表单
  const submitForm = async () => {
    await formRef.value.validate()
    
    if(isEdit.value) {
      // 更新数据
      const index = categories.value.findIndex(item => item.id === formData.id)
      categories.value.splice(index, 1, formData)
    } else {
      // 新增数据
      categories.value.push({
        ...formData,
        id: Date.now(),
        createTime: new Date().toISOString().slice(0, 10) + ' ' + 
          new Date().toTimeString().slice(0,5)
      })
    }
    
    ElMessage.success(isEdit.value ? '修改成功' : '新增成功')
    dialogVisible.value = false
  }
  
  // 删除操作
  const handleDelete = (id) => {
    ElMessageBox.confirm('确认删除该分类吗？', '警告', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      categories.value = categories.value.filter(item => item.id !== id)
      ElMessage.success('删除成功')
    })
  }
  </script>
  
  <style scoped>
  .category-manage {
    padding: 20px;
    background: #fff;
    border-radius: 4px;
  }
  
  .operation-bar {
    margin-bottom: 20px;
  }
  
  .el-button--primary {
    background-color: #65a298;
    border-color: #65a298;
  }
  
  .el-button--primary:hover {
    background-color: #78b0a6;
    border-color: #78b0a6;
  }
  
  .el-dialog__header {
    background-color: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
  }
  
  .el-form-item__label {
    color: #65a298;
  }
  </style>