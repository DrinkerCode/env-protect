<template>
    <div class="type-manage">
      <!-- 操作栏 -->
      <div class="operation-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>新增类型
        </el-button>
      </div>
  
      <!-- 数据表格 -->
      <el-table 
        :data="typeData"
        stripe
        style="width: 100%"
        max-height="600"
      >
        <el-table-column type="index" label="序号" width="60" fixed />
        <el-table-column prop="typeName" label="类型名称" width="180" />
        <el-table-column prop="unit" label="单位" width="120" />
        <el-table-column label="参考范围" width="200">
          <template #default="{ row }">
            {{ row.minValue }} - {{ row.maxValue }}
          </template>
        </el-table-column>
        <el-table-column prop="description" label="描述说明" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status ? 'success' : 'danger'">
              {{ row.status ? '启用' : '停用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
  
      <!-- 编辑对话框 -->
      <el-dialog
        v-model="dialogVisible"
        :title="isEdit ? '编辑类型' : '新增类型'"
        width="600px"
      >
        <el-form
          :model="formData"
          :rules="rules"
          ref="formRef"
          label-width="100px"
        >
          <el-form-item label="类型名称" prop="typeName">
            <el-input v-model="formData.typeName" />
          </el-form-item>
          <el-form-item label="单位" prop="unit">
            <el-input v-model="formData.unit" />
          </el-form-item>
          <el-form-item label="参考范围" required>
            <el-col :span="11">
              <el-form-item prop="minValue">
                <el-input-number 
                  v-model="formData.minValue"
                  :precision="2"
                  controls-position="right"
                />
              </el-form-item>
            </el-col>
            <el-col :span="2" class="text-center">-</el-col>
            <el-col :span="11">
              <el-form-item prop="maxValue">
                <el-input-number 
                  v-model="formData.maxValue"
                  :precision="2"
                  controls-position="right"
                />
              </el-form-item>
            </el-col>
          </el-form-item>
          <el-form-item label="状态" prop="status">
            <el-switch
              v-model="formData.status"
              active-text="启用"
              inactive-text="停用"
            />
          </el-form-item>
          <el-form-item label="描述说明" prop="description">
            <el-input 
              v-model="formData.description" 
              type="textarea" 
              :rows="3" 
            />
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
  
  // 生成模拟数据
  const generateTypeData = () => {
    const types = [
      { typeName: '空气质量AQI', unit: '', min: 0, max: 500 },
      { typeName: '水质PH值', unit: 'pH', min: 0, max: 14 },
      { typeName: 'PM2.5浓度', unit: 'μg/m³', min: 0, max: 500 },
      { typeName: '噪声分贝', unit: 'dB', min: 0, max: 120 },
      { typeName: '土壤湿度', unit: '%', min: 0, max: 100 },
      { typeName: 'CO₂浓度', unit: 'ppm', min: 300, max: 2000 },
      { typeName: '水温', unit: '℃', min: -10, max: 50 },
      { typeName: '风速', unit: 'm/s', min: 0, max: 20 },
      { typeName: '臭氧浓度', unit: 'ppb', min: 0, max: 200 },
      { typeName: '悬浮颗粒物', unit: 'μg/m³', min: 0, max: 500 },
      { typeName: '化学需氧量', unit: 'mg/L', min: 0, max: 100 },
      { typeName: '氨氮含量', unit: 'mg/L', min: 0, max: 10 },
      { typeName: '总磷含量', unit: 'mg/L', min: 0, max: 5 },
      { typeName: '重金属铅', unit: 'mg/kg', min: 0, max: 1 },
      { typeName: '辐射强度', unit: 'μSv/h', min: 0, max: 10 }
    ]
  
    return types.map((item, index) => ({
      id: index + 1,
      typeName: item.typeName,
      unit: item.unit,
      minValue: item.min,
      maxValue: item.max,
      description: `${item.typeName}监测标准范围`,
      status: Math.random() > 0.2,
      createTime: `2024-03-${String(15 - index).padStart(2, '0')} 10:00`
    }))
  }
  
  // 数据初始化
  const typeData = ref(generateTypeData())
  
  // 对话框状态
  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const formRef = ref(null)
  const formData = reactive({
    id: null,
    typeName: '',
    unit: '',
    minValue: 0,
    maxValue: 100,
    description: '',
    status: true
  })
  
  // 验证规则
  const rules = {
    typeName: [
      { required: true, message: '请输入类型名称', trigger: 'blur' },
      { min: 2, max: 20, message: '长度在2到20个字符', trigger: 'blur' }
    ],
    unit: [
      { required: true, message: '请输入单位', trigger: 'blur' }
    ],
    minValue: [
      { required: true, message: '请输入最小值', trigger: 'blur' },
      { validator: (rule, value, callback) => {
        if (value >= formData.maxValue) {
          callback(new Error('最小值不能大于等于最大值'))
        } else {
          callback()
        }
      }, trigger: 'change' }
    ],
    maxValue: [
      { required: true, message: '请输入最大值', trigger: 'blur' },
      { validator: (rule, value, callback) => {
        if (value <= formData.minValue) {
          callback(new Error('最大值不能小于等于最小值'))
        } else {
          callback()
        }
      }, trigger: 'change' }
    ]
  }
  
  // 新增类型
  const handleAdd = () => {
    isEdit.value = false
    Object.assign(formData, {
      id: null,
      typeName: '',
      unit: '',
      minValue: 0,
      maxValue: 100,
      description: '',
      status: true
    })
    dialogVisible.value = true
  }
  
  // 编辑类型
  const handleEdit = (row) => {
    isEdit.value = true
    Object.assign(formData, JSON.parse(JSON.stringify(row)))
    dialogVisible.value = true
  }
  
  // 提交表单
  const submitForm = async () => {
    await formRef.value.validate()
    
    const newData = {
      ...formData,
      id: isEdit.value ? formData.id : Date.now()
    }
  
    if(isEdit.value) {
      const index = typeData.value.findIndex(item => item.id === newData.id)
      typeData.value.splice(index, 1, newData)
    } else {
      typeData.value.push(newData)
    }
  
    ElMessage.success(isEdit.value ? '修改成功' : '新增成功')
    dialogVisible.value = false
  }
  
  // 删除类型
  const handleDelete = (id) => {
    ElMessageBox.confirm('确认删除该类型？', '警告', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      typeData.value = typeData.value.filter(item => item.id !== id)
      ElMessage.success('删除成功')
    })
  }
  </script>
  
  <style scoped>
  .type-manage {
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
  
  .el-form-item__label {
    color: #65a298;
    font-weight: 500;
  }
  
  .el-dialog__header {
    border-bottom: 1px solid #e4e7ed;
  }
  
  .el-table {
    margin-top: 20px;
    box-shadow: 0 2px 12px 0 rgba(0,0,0,0.1);
  }
  
  .text-center {
    text-align: center;
    line-height: 32px;
  }
  </style>