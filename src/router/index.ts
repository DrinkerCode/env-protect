import {createRouter,createWebHistory} from 'vue-router';
import indexVue from '@/views/index.vue';
import homeVue from '@/views/home.vue';
import home_indexVue from '@/components/home/home_index.vue';
import home_loginVue from '@/components/home/login.vue';
import home_registerVue from '@/components/home/register.vue';
import articleVue from '@/views/article.vue';
import articleDetailVue from '@/views/articleDetail.vue';
import dataVue from '@/views/data.vue';
import forgetVue from '@/views/forget.vue';
import activityVue from '@/views/activity.vue';
import my_activityVue from '@/views/my_activity.vue';
import checkActivityVue from '@/views/checkActivity.vue';
import communityVue from '@/views/community.vue';
import CommunityPostVue from '@/views/post.vue';
import myselfVue from '@/views/myself.vue';
import manergeVue from '@/views/manerge.vue';
import articleTypeVue from '@/components/home/articleType.vue';
import histroyVue from '@/components/home/histroy.vue';
import dataTypeVue from '@/components/home/dataType.vue';
const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'index',
            component: indexVue
        },
        {
            path: '/home',
            name: 'home',
            component: homeVue,
            children: [
                {
                    path: '/home',
                    name: 'home_indexVue',
                    component: home_indexVue
                    
                },
                {
                    path: '/home/login',
                    name: 'home_loginVue',
                    component: home_loginVue
                },
                {
                    path: '/home/register',
                    name: 'home_registerVue',
                    component: home_registerVue
                }
            ]
            
        },
        {
            path: '/article',
            name: 'article',
            component: articleVue
        },
        {
            path: '/articleDetail',
            name: 'articleDetail',
            component: articleDetailVue
        },
        {
            path: '/data',
            name: 'data',
            component: dataVue
        },
        {
            path: '/forget',
            name: 'forget',
            component: forgetVue
        },
        {
            path: '/activity',
            name: 'activity',
            component: activityVue
        },
        {
            path: '/my-activities',
            name: 'my-activities',
            component: my_activityVue
        },
        {
            path: '/activity-detail',
            name: 'checkActivity',
            component: checkActivityVue
        },

        {
            path: '/community',
            name: 'community',
            component: communityVue
        },
        {
            path: '/community/post/:id',
            name: 'CommunityPost',
            component: CommunityPostVue,
            props: true
        },
        {
            path: '/myself',
            name: 'myself',
            component: myselfVue
        },
        {
            path: '/manerge',
            name: 'manerge',
            component: manergeVue,
            children:  [
                {
                    path: '/manerge',
                    name: 'articleType',
                    component: articleTypeVue
                }
                ,
                {
                    path: '/manerge/histroy',
                    name: 'histroy',
                    component: histroyVue
                },
                {
                    path: '/manerge/dataType',
                    name: 'dataType',
                    component: dataTypeVue
                }

            ]
        }

        
        
    ]
})

export default router;