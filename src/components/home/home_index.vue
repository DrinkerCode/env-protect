<template>
        <img id="home_paper" src="@/assets/img/home/paper.jpeg" alt=""></img>
    <a target="_blank" href="https://www.ie-expo.cn/#/"><img id="huanbo_dispaly" class="net_huanbo" src="@/assets/img/home/huanbo_display.png" alt=""></img></a>
    <a target="_blank" href="https://www.cenews.com.cn/"><img id="huanbo_dispaly" class="net_huanbo" src="@/assets/img/home/huanjingNet.png" alt=""></img></a>
    <a target="_blank" href="https://www.hjbhzz.com/"><img id="huanbo_dispaly" class="net_huanbo" src="@/assets/img/home/guangfang.png" alt=""></img></a>
    <div id="right_title">环保聚合平台咨询平台</div>
    <div  class="right_text">环保人士了解世界的绝佳途径<br>进入环保聚合平台，离世界可持续发展更近一步</div>
    <p id="moreDetail" class="right_text"><br>了解更多</p>
    <div id="englishTitle">Carrot Environmental Protection
        <br>
        Aggregation Platform</div>
</template>

<script setup lang="ts">

</script>
<style scoped>
    /* 主区域 */
    #home_paper{
        width: 80%;
        position: relative;
        height: 550px;
        opacity: 1;
        left: 10%;
        border-radius: 10px;
    }
    .net_huanbo{
        width: 380px;
        height: 250px;
        position: relative;
        top: 3%;
        left: 4%;
        float: left;
        margin-left: 2%;
        transition: all 0.5s;
    }
    .net_huanbo:hover{
        transform: scale(1.1);
        cursor: pointer;
    }
    #right_title{
        position: relative;
        left: 20%;
        top: 8%;
        float: inline-start;
        font-size: 25px;
        font-family: '宋体';
        font-weight: 800;
    }
    .right_text{
        position: relative;
        left: 5%;
        top: 13%;
        float: inline-start;
        font-size: 20px;
        font-family: '宋体';
        line-height: 200%;
        font-weight: 600;
    }
    #moreDetail{
        margin-left: 5px;
        margin-top: 18px;
        font-size: 15px;
        color: rgb(197, 243, 245);
        cursor: pointer;
    }
    #moreDetail:hover{
        color: black;
    }
    /* 字体倾斜 */
    #englishTitle{
        position: relative;
        left: 12%;
        top: 15%;
        float: inline-start;
        font-size: 25px;
        font-family: 'Times New Roman', Times, serif;
        font-style: italic;
        line-height: 200%;
        font-weight: 600;
    }
</style>