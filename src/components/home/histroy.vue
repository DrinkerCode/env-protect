<template>
    <div class="history-data">
      <!-- 操作栏 -->
      <div class="operation-bar">
        <el-button type="primary" @click="handleAdd">
          <el-icon><Plus /></el-icon>新增记录
        </el-button>
      </div>
  
      <!-- 数据表格 -->
      <el-table 
        :data="historyData"
        stripe
        style="width: 100%"
        max-height="600"
      >
        <el-table-column type="index" label="序号" width="60" fixed />
        <el-table-column 
          v-for="(item, index) in tableHeaders"
          :key="index"
          :prop="item.prop"
          :label="item.label"
          :width="item.width"
        >
          <template #default="{ row }" v-if="item.unit">
            {{ row[item.prop] }} {{ item.unit }}
          </template>
        </el-table-column>
        
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button size="small" @click="handleEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
  
      <!-- 数据编辑对话框 -->
      <el-dialog
        v-model="dialogVisible"
        :title="isEdit ? '编辑数据' : '新增数据'"
        width="800px"
      >
        <el-form
          :model="formData"
          :rules="rules"
          ref="formRef"
          label-width="120px"
          label-position="left"
        >
          <el-row :gutter="20">
            <el-col :span="12" v-for="(item, index) in formItems" :key="index">
              <el-form-item 
                :label="item.label" 
                :prop="item.prop"
                :rules="item.rules"
              >
                <el-input-number 
                  v-model="formData[item.prop]"
                  :precision="item.precision"
                  :step="item.step"
                  :min="item.min"
                  controls-position="right"
                  v-if="item.type === 'number'"
                />
                <el-input
                  v-model="formData[item.prop]"
                  v-else
                />
              </el-form-item>
            </el-col>
          </el-row>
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
  
  // 随机数据生成函数
  const generateRandomData = (id) => {
    const randomDate = () => {
      const start = new Date(2024, 0, 1)
      const end = new Date()
      return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()))
        .toISOString()
        .slice(0, 16)
        .replace('T', ' ')
    }
  
    return {
      id: id,
      aqi: Math.floor(Math.random() * 300 + 50),
      ph: (Math.random() * 14).toFixed(1),
      pm25: Math.floor(Math.random() * 300),
      noise: Math.floor(Math.random() * 90 + 30),
      humidity: (Math.random() * 100).toFixed(1),
      co2: Math.floor(Math.random() * 1000 + 300),
      waterTemp: (Math.random() * 40 - 10).toFixed(1),
      windSpeed: (Math.random() * 15).toFixed(1),
      o3: Math.floor(Math.random() * 100),
      tsp: Math.floor(Math.random() * 200),
      cod: (Math.random() * 50).toFixed(2),
      nh3n: (Math.random() * 2).toFixed(3),
      tp: (Math.random() * 1).toFixed(3),
      pb: (Math.random() * 0.01).toFixed(4),
      radiation: (Math.random() * 1).toFixed(2),
      date: randomDate()
    }
  }
  
  // 表头配置
  const tableHeaders = [
    { prop: 'aqi', label: '空气质量AQI', unit: '', width: 120 },
    { prop: 'ph', label: '水质PH值', unit: 'pH', width: 120 },
    { prop: 'pm25', label: 'PM2.5浓度', unit: 'μg/m³', width: 130 },
    { prop: 'noise', label: '噪声分贝', unit: 'dB', width: 120 },
    { prop: 'humidity', label: '土壤湿度', unit: '%', width: 120 },
    { prop: 'co2', label: 'CO₂浓度', unit: 'ppm', width: 120 },
    { prop: 'waterTemp', label: '水温', unit: '℃', width: 100 },
    { prop: 'windSpeed', label: '风速', unit: 'm/s', width: 100 },
    { prop: 'o3', label: '臭氧浓度', unit: 'ppb', width: 120 },
    { prop: 'tsp', label: '悬浮颗粒物', unit: 'μg/m³', width: 140 },
    { prop: 'cod', label: '化学需氧量', unit: 'mg/L', width: 140 },
    { prop: 'nh3n', label: '氨氮含量', unit: 'mg/L', width: 140 },
    { prop: 'tp', label: '总磷含量', unit: 'mg/L', width: 140 },
    { prop: 'pb', label: '重金属铅', unit: 'mg/kg', width: 140 },
    { prop: 'radiation', label: '辐射强度', unit: 'μSv/h', width: 140 }
  ]
  
  // 表单配置
  const formItems = [
    { prop: 'aqi', label: '空气质量AQI', type: 'number', min: 0, max: 500, step: 10 },
    { prop: 'ph', label: '水质PH值', type: 'number', min: 0, max: 14, precision: 1, step: 0.1 },
    { prop: 'pm25', label: 'PM2.5浓度', type: 'number', min: 0, step: 5 },
    { prop: 'noise', label: '噪声分贝', type: 'number', min: 0, max: 120 },
    { prop: 'humidity', label: '土壤湿度', type: 'number', min: 0, max: 100, precision: 1 },
    { prop: 'co2', label: 'CO₂浓度', type: 'number', min: 300, step: 50 },
    { prop: 'waterTemp', label: '水温', type: 'number', min: -10, max: 50, precision: 1 },
    { prop: 'windSpeed', label: '风速', type: 'number', min: 0, precision: 1 },
    { prop: 'o3', label: '臭氧浓度', type: 'number', min: 0, step: 5 },
    { prop: 'tsp', label: '悬浮颗粒物', type: 'number', min: 0 },
    { prop: 'cod', label: '化学需氧量', type: 'number', min: 0, precision: 2 },
    { prop: 'nh3n', label: '氨氮含量', type: 'number', min: 0, precision: 3 },
    { prop: 'tp', label: '总磷含量', type: 'number', min: 0, precision: 3 },
    { prop: 'pb', label: '重金属铅', type: 'number', min: 0, precision: 4 },
    { prop: 'radiation', label: '辐射强度', type: 'number', min: 0, precision: 2 }
  ]
  
  // 生成20条随机数据
  const historyData = ref(Array.from({ length: 20 }, (_, i) => generateRandomData(i + 1)))
  
  // 对话框状态
  const dialogVisible = ref(false)
  const isEdit = ref(false)
  const formRef = ref(null)
  const formData = reactive({
    id: null,
    ...Object.fromEntries(formItems.map(item => [item.prop, null])),
    date: ''
  })
  
  // 验证规则
  const rules = {
    aqi: [{ required: true, message: '请输入AQI值', trigger: 'blur' }],
    ph: [
      { required: true, message: '请输入PH值', trigger: 'blur' },
      { type: 'number', min: 0, max: 14, message: 'PH值范围0-14' }
    ],
    pm25: [{ required: true, message: '请输入PM2.5浓度', trigger: 'blur' }],
    noise: [{ required: true, message: '请输入噪声分贝', trigger: 'blur' }],
    humidity: [{ required: true, message: '请输入土壤湿度', trigger: 'blur' }],
    co2: [{ required: true, message: '请输入CO₂浓度', trigger: 'blur' }],
    waterTemp: [{ required: true, message: '请输入水温', trigger: 'blur' }],
    windSpeed: [{ required: true, message: '请输入风速', trigger: 'blur' }],
    o3: [{ required: true, message: '请输入臭氧浓度', trigger: 'blur' }],
    tsp: [{ required: true, message: '请输入悬浮颗粒物', trigger: 'blur' }],
    cod: [{ required: true, message: '请输入化学需氧量', trigger: 'blur' }],
    nh3n: [{ required: true, message: '请输入氨氮含量', trigger: 'blur' }],
    tp: [{ required: true, message: '请输入总磷含量', trigger: 'blur' }],
    pb: [{ required: true, message: '请输入重金属铅', trigger: 'blur' }],
    radiation: [{ required: true, message: '请输入辐射强度', trigger: 'blur' }]
  }
  
  // 新增记录
  const handleAdd = () => {
    isEdit.value = false
    Object.assign(formData, {
      id: null,
      ...Object.fromEntries(formItems.map(item => [item.prop, null])),
      date: ''
    })
    dialogVisible.value = true
  }
  
  // 编辑记录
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
      id: isEdit.value ? formData.id : Date.now(),
      date: new Date().toISOString().slice(0, 10) + ' ' + 
        new Date().toTimeString().slice(0,5)
    }
  
    if(isEdit.value) {
      const index = historyData.value.findIndex(item => item.id === newData.id)
      historyData.value.splice(index, 1, newData)
    } else {
      historyData.value.push(newData)
    }
  
    ElMessage.success(isEdit.value ? '修改成功' : '新增成功')
    dialogVisible.value = false
  }
  
  // 删除记录
  const handleDelete = (id) => {
    ElMessageBox.confirm('确认删除该记录？', '警告', {
      confirmButtonText: '确认',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      historyData.value = historyData.value.filter(item => item.id !== id)
      ElMessage.success('删除成功')
    })
  }
  </script>
  
  <style scoped>
  .history-data {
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
  
  .el-table::before {
    height: 0;
  }
  
  .el-table__body-wrapper::-webkit-scrollbar {
    height: 8px;
  }
  
  .el-table__body-wrapper::-webkit-scrollbar-thumb {
    background-color: #65a298;
    border-radius: 4px;
  }
  </style>