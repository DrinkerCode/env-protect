<template>
    <back></back>
    <div class="dashboard-container">
        <el-button 
      class="back-button" 
      icon="el-icon-arrow-left" 
      @click="goBack">
    </el-button>
      <!-- 标题 -->
      <h1 class="dashboard-title" @click="getMessage">空气质量实时监测大屏</h1>
      
      <!-- 图表容器 -->
      <div class="chart-grid">
        <!-- AQI仪表盘 -->
        <div class="chart-item gauge">
          <div ref="gaugeChart" class="chart"></div>
        </div>
        
        <!-- 主要污染物雷达图 -->
        <div class="chart-item radar">
          <div ref="radarChart" class="chart"></div>
        </div>
        
        <!-- 实时数据折线图 -->
        <div class="chart-item line">
          <div ref="lineChart" class="chart"></div>
        </div>
        
        <!-- 污染物比例饼图 -->
        <div class="chart-item pie">
          <div ref="pieChart" class="chart"></div>
        </div>
        
        <!-- 24小时趋势柱状图 -->
        <div class="chart-item bar">
          <div ref="barChart" class="chart"></div>
        </div>
  
        <!-- Scatter Chart (空气质量散点图) -->
        <div class="chart-item scatter">
          <div ref="scatterChart" class="chart"></div>
        </div>

  
        <!-- Funnel Chart (污染物消耗漏斗图) -->
        <div class="chart-item funnel">
          <div ref="funnelChart" class="chart"></div>
        </div>
  
        <!-- Tree Chart (空气质量树状图) -->
        <div class="chart-item tree">
          <div ref="treeChart" class="chart"></div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref, onMounted, onBeforeUnmount } from 'vue'
  import * as echarts from 'echarts'
  import { useIntervalFn } from '@vueuse/core'
  import { ElMessage } from 'element-plus'
  import back from '@/scene/back.vue'
  import { useRouter } from 'vue-router'



  function getMessage(){
    ElMessage.error('AQI数据异常')
  }


  const router = useRouter()
  // Function to navigate back
const goBack = () => {
  router.go(-1)  // Go back to the previous page
}
  const gaugeChart = ref<HTMLElement>()
  const radarChart = ref<HTMLElement>()
  const lineChart = ref<HTMLElement>()
  const pieChart = ref<HTMLElement>()
  const barChart = ref<HTMLElement>()
  const scatterChart = ref<HTMLElement>()
  const funnelChart = ref<HTMLElement>()
  const treeChart = ref<HTMLElement>()
  
  let gaugeInstance: echarts.ECharts
  let radarInstance: echarts.ECharts
  let lineInstance: echarts.ECharts
  let pieInstance: echarts.ECharts
  let barInstance: echarts.ECharts
  let scatterInstance: echarts.ECharts
  let heatmapInstance: echarts.ECharts
  let funnelInstance: echarts.ECharts
  let treeInstance: echarts.ECharts
  
  // Simulated data for 8 charts
  const mockData = {
    aqi: 76,
    co: 0.8,
    co_24: 1.2,
    no2: 25,
    o3: 90,
    pm25: 35,
    pm10: 58,
    so2: 12,
    hours: Array.from({ length: 24 }, (_, i) => i),
    pm25_24: Array.from({ length: 24 }, () => Math.floor(Math.random() * 100)),
    co_24_hourly: Array.from({ length: 24 }, () => Math.random() * 2),
    pieData: [
      { name: 'PM2.5', value: 35 },
      { name: 'PM10', value: 58 },
      { name: 'CO', value: 0.8 },
      { name: 'NO2', value: 25 },
      { name: 'O3', value: 90 },
      { name: 'SO2', value: 12 },
    ],
    scatterData: Array.from({ length: 50 }, () => [Math.random() * 100, Math.random() * 100]),
    heatmapData: Array.from({ length: 100 }, () => [Math.floor(Math.random() * 10), Math.floor(Math.random() * 10), Math.random() * 100]),
    funnelData: [
      { value: 120, name: 'Step 1' },
      { value: 90, name: 'Step 2' },
      { value: 60, name: 'Step 3' },
      { value: 30, name: 'Step 4' },
      { value: 10, name: 'Step 5' }
    ],
    treeData: {
      name: '污染物监控',
      children: [
        { name: 'PM2.5', value: 35 },
        { name: 'PM10', value: 58 },
        { name: 'CO', value: 0.8 },
        { name: 'SO2', value: 12 },
        { name: 'NO2', value: 25 },
        { name: 'O3', value: 90 },
      ]
    }
  }
  
  // Backend request function placeholder
  const fetchRealTimeData = async () => {
    return mockData
  }
  
  // Initialize all charts
  const initCharts = async () => {
    const data = await fetchRealTimeData()
  
    // AQI Gauge
    gaugeInstance = echarts.init(gaugeChart.value!)
    gaugeInstance.setOption({
      title: { text: '实时AQI指数', left: 'center' },
      series: [{
        type: 'gauge',
        center: ['50%', '60%'],
        data: [{ value: data.aqi, name: 'AQI' }],
        axisLine: { lineStyle: { color: [[0.3, '#67e0e3'], [0.7, '#37a2da'], [1, '#fd666d']], width: 20 }},
        detail: { fontSize: 20 }
      }]
    })
  
    // Radar Chart
    radarInstance = echarts.init(radarChart.value!)
    radarInstance.setOption({
      title: { text: '污染物对比', left: 'center' },
      radar: {
        indicator: [
          { name: 'PM2.5', max: 100 },
          { name: 'PM10', max: 150 },
          { name: 'SO2', max: 50 },
          { name: 'NO2', max: 50 },
          { name: 'CO', max: 2 },
          { name: 'O3', max: 150 }
        ]
      },
      series: [{
        type: 'radar',
        data: [{ value: [data.pm25, data.pm10, data.so2, data.no2, data.co, data.o3] }]
      }]
    })
  
    // Line Chart (Real-time PM2.5 trend)
    lineInstance = echarts.init(lineChart.value!)
    lineInstance.setOption({
      title: { text: '24小时PM2.5变化趋势', left: 'center' },
      xAxis: {
        type: 'category',
        data: data.hours
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 100
      },
      series: [{
        data: data.pm25_24,
        type: 'line',
        smooth: true,
        areaStyle: {},
        color: '#67e0e3'
      }]
    })
  
    // Pie Chart (Pollution Proportion)
    pieInstance = echarts.init(pieChart.value!)
    pieInstance.setOption({
      title: { text: '污染物比例', left: 'center' },
      series: [{
        type: 'pie',
        radius: '50%',
        data: data.pieData,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }]
    })
  
    // Bar Chart (CO concentration in last 24 hours)
    barInstance = echarts.init(barChart.value!)
    barInstance.setOption({
      title: { text: '24小时CO浓度变化', left: 'center' },
      xAxis: {
        type: 'category',
        data: data.hours
      },
      yAxis: {
        type: 'value',
        min: 0,
        max: 2
      },
      series: [{
        data: data.co_24_hourly,
        type: 'bar',
        color: '#fd666d'
      }]
    })
  
    // Scatter Chart
    scatterInstance = echarts.init(scatterChart.value!)
    scatterInstance.setOption({
      title: { text: '污染物散点分布', left: 'center' },
      xAxis: { type: 'value' },
      yAxis: { type: 'value' },
      series: [{
        type: 'scatter',
        data: data.scatterData,
        symbolSize: 10,
        itemStyle: {
          color: '#79b860'
        }
      }]
    })
  

  
    // Funnel Chart
    funnelInstance = echarts.init(funnelChart.value!)
    funnelInstance.setOption({
      title: { text: '污染物漏斗', left: 'center' },
      series: [{
        type: 'funnel',
        data: data.funnelData,
        label: { position: 'inside' },
        itemStyle: { borderColor: '#fff', borderWidth: 1 },
        width: '80%'
      }]
    })
  
    // Tree Chart
    treeInstance = echarts.init(treeChart.value!)
    treeInstance.setOption({
      title: { text: '污染物监控树状图', left: 'center' },
      series: [{
        type: 'tree',
        data: [data.treeData],
        top: '5%',
        left: '10%',
        bottom: '5%',
        right: '10%',
        symbolSize: 7,
        label: {
          position: 'top',
          verticalAlign: 'middle',
          align: 'center'
        },
        lineStyle: {
          color: '#79b860',
          width: 2,
          curveness: 0.5
        }
      }]
    })
  }
  
  // Resize charts
  const resizeCharts = () => {
    gaugeInstance?.resize()
    radarInstance?.resize()
    lineInstance?.resize()
    pieInstance?.resize()
    barInstance?.resize()
    scatterInstance?.resize()
    heatmapInstance?.resize()
    funnelInstance?.resize()
    treeInstance?.resize()
  }
  
  // Initialize charts on mount
  onMounted(() => {
    initCharts()
    window.addEventListener('resize', resizeCharts)
  
    // Simulate real-time updates
    useIntervalFn(() => {
      initCharts()
    }, 5000)
  })
  
  onBeforeUnmount(() => {
    window.removeEventListener('resize', resizeCharts)
    gaugeInstance?.dispose()
    radarInstance?.dispose()
    lineInstance?.dispose()
    pieInstance?.dispose()
    barInstance?.dispose()
    scatterInstance?.dispose()
    heatmapInstance?.dispose()
    funnelInstance?.dispose()
    treeInstance?.dispose()
  })
  </script>
  
  <style scoped>
  .dashboard-container {
    width: 100vw;
    height: 100vh;
    padding: 20px;
    position: absolute;
    top: 0;
    overflow: hidden;
  }
  
  .dashboard-title {
    text-align: center;
    color: #fff;
    font-size: 32px;
    margin-bottom: 30px;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
  }
  
  .chart-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(3, 400px);
    gap: 20px;
  }
  
  .chart-item {
    background: rgba(255, 255, 255, 0.438);
    border-radius: 10px;
    padding: 15px;
    top: 40%;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
  
  .chart {
    width: 100%;
    height: 100%;
  }
  
  @media (max-width: 1600px) {
    .chart-grid {
      grid-template-columns: repeat(3, 1fr);
    }
  }
  </style>
  