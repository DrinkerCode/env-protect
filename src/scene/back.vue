<template>
    <div  ref="container" class="three-container"></div>
  </template>
  
  <script setup>
  import { onMounted, ref } from 'vue';
  import * as THREE from 'three';
  
  const container = ref(null);
  
  onMounted(() => {
    const width = window.innerWidth;
    const height = window.innerHeight;
  
    // 场景、相机和渲染器
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });  // 设置透明背景
    renderer.setSize(width, height);
    container.value.appendChild(renderer.domElement);
    
    // 创建一个平面几何体来模拟水面
    const geometry = new THREE.PlaneGeometry(width/2, height/2, 64, 64);  // 32x32 网格
    const material = new THREE.MeshBasicMaterial({
      color: 0xffffff,  // 设置白色
      transparent: true,
      opacity: 0.5,
      side: THREE.DoubleSide,
      wireframe: true  // 显示线框
    });
    const plane = new THREE.Mesh(geometry, material);
    scene.add(plane);
  
    // 设置相机位置
    camera.position.z = 30;
    
    // 定义波动参数
    const waveSpeed = 0.4;   // 水波的速度
    const waveHeight = 8;    // 水波的高度
  
    // 获取几何体的顶点属性（BufferGeometry）
    const position = geometry.attributes.position;
  
    // 用来记录时间
    let time = 0;
  
    // 动画更新函数
    const animate = function () {
      requestAnimationFrame(animate);
  
      // 更新水波的时间
      time += 0.01;
  
      // 获取顶点位置的数据
      const vertices = position.array;
  
      // 对每个顶点进行水波动画
      for (let i = 0; i < vertices.length; i += 3) {  // 由于每个顶点有3个值（x, y, z）
        const x = vertices[i];
        const y = vertices[i + 1];
        const distance = Math.sqrt(x * x + y * y); // 计算距离中心的距离
  
        // 修改z轴的高度，使其产生动态的水波效果
        vertices[i + 2] = Math.sin(distance * 0.3 + waveSpeed * i + time) * waveHeight;  
      }
  
      // 更新顶点数据
      position.needsUpdate = true;
  
      // 渲染场景
      renderer.render(scene, camera);
    };
  
    animate();
  
    // 监听窗口调整大小
    window.addEventListener('resize', () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    });
  });
  </script>
  
  <style scoped>
  .three-container {
    width: 100%;
    height: 100vh;
    overflow: hidden;
    background:radial-gradient(#51d4ad73,#006b5d);
  }
  </style>
  