<template>
  <back></back>
  <div id="indexContent">
    <div id="indexTitle">环保聚合平台</div>
    <div id="indexSubTitle">Protection Aggregation Platform</div>
    <div id="goHome" @click="router.push('/home')">点击进入</div>
  </div>
</template>
<style scoped>
#indexContent{
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
}
#indexTitle{
  width: 100%;
  text-align: center;
  font-family: '宋体';
  font-size: 130px;
  color: #000000;
  position: absolute;
  top: 35%;
  cursor: pointer;
}
#indexSubTitle{
  width: 100%;
  text-align: center;
  font-family: 'Times New Roman', Times, serif;
  font-size: 35px;
  color: #000000;
  position: absolute;
  top: 50%;
  cursor: pointer;
}
#goHome{
  width: 100%;
  text-align: center;
  font-family: 'Times New Roman', Times, serif;
  font-size: 35px;
  color: #000000;
  position: absolute;
  top: 58%;
  cursor: pointer;
}
</style>
<script setup lang="ts">
import router from '@/router';
import back from '@/scene/back.vue';
</script>