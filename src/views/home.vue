<template>
    <back></back>
    <div id="homeContent">
        <div id="home_left">
            <div id="left_topNav">
                <div id="logoBox">
                    <img src="@/assets/img/home/logo.png" alt="">
                </div>
                <div class="navLi" @click="router.push('/')">
                    首页
                </div>
                <div class="navLi">
                    我的账户
                </div>
                <div class="navLi">
                    菜单
                </div>
                <div  class="navLi">
                    关于我们
                </div>
            </div>
            <div id="left_content" v-if="homeStatue==0">
                <div id="left_Message">
                    用行动守护生态环境，让地球更加美丽宜居，共建绿色美好未来。
                </div>
                <el-button class="home_button" type="primary" @click="LoginPage">登录</el-button>
                <el-button id="register_button" class="home_button" type="primary" @click="RegisterPage">注册</el-button>
            </div>
            <div id="left_content" v-else>
                <div id="left_Message">
                    登录或创建一个新用户
                </div>
                <p class="home_button" @click="LoginPage" :class="{'activeMessage':homeStatue==1}">登录</p>
                <p id="registerTitle" @click="RegisterPage" class="home_button" :class="{'activeMessage':homeStatue==-1}">注册</p>
            </div>
        </div>
        <div id="home_right">
            <router-view></router-view>
        </div>
    </div>
</template>
<style scoped>
    #homeContent{
        width: 100%;
        height: 100%;
        position: absolute;
        top: 0;
        left: 0;
        /* z-index: 1; */
    }
    /* 毛玻璃 */
    #home_left{
        width: 30%;
        height: 100%;
        position: absolute;
        left: 0;
        top: 0;
        background-color: rgba(168, 166, 170, 0.26);
        backdrop-filter: blur(10px);
    }
    #left_topNav{
        width: 100%;
        height: 8%;
        position: relative;
        top: 0;
        left: 0;
        /* background-color: rebeccapurple; */
    }
    #logoBox{
        height: 50%;
        background-color: rgb(255, 255, 255);
        border-radius: 50%;
        overflow: hidden;
        position: absolute;
        top: 25%;
        left: 5%;
    }
    #logoBox img{
        width: 100%;
        height: 100%;
    }
    .navLi{
        position: relative;
        top: 40%;
        font-size: 20px;
        font-family: '宋体';
        font-weight: 800;
        left: 20%;
        float: left;
        margin-left: 5%;
        cursor: pointer;
    }
    #left_Message{
        width: 100%;
        height: 0%;
        position: relative;
        text-align: center;
        margin-top: 60%;
        font-size: 25px;
        font-family: '宋体';
        padding: 5%;
    }
    .home_button{
        background:none;
        border: none;
        color: rgb(23, 80, 58);
        font-size: 20px;
        font-family: '宋体';
        font-weight: 800;
        position: absolute;
        left: 30%;
        cursor: pointer;
    }
    .home_button:hover{
        background: rgba(243, 243, 243, 0);
    }
    #register_button{
        left: 50%;
    }

    #home_right{
        width: 70%;
        height: 100%;
        position: absolute;
        left: 30%;
        top: 0;
        background-color: rgba(224, 224, 224, 0.137);
        backdrop-filter: blur(10px);
        overflow: scroll;
    }
    .activeMessage{
        color: rgb(45, 138, 102);
        border-bottom: 1px solid rgb(30, 90, 35);
    }

    #registerTitle{
        margin-top: 6%;
    }
</style>
<script setup lang="ts">
import back from '@/scene/back.vue';
import { useRouter } from 'vue-router';
import { ref, onMounted } from 'vue';
import Login from '@/components/home/login.vue';
const homeStatue = ref(0);
const router = useRouter();
function LoginPage(){
    homeStatue.value = 1;
    router.push('/home/login');
}
function RegisterPage(){
    homeStatue.value = -1;
    router.push('/home/register');
}
</script>