/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 10:32:53
 * @LastEditTime: 2025-10-28 14:39:59
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 入口文件
 */
import { createApp } from 'vue';
import App from './App.vue';

// 导入element-plus组件库
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';

// 导入自定义css
import '@/assets/style/index.scss';

// 导入全局路由
import router from '@/router';

// 创建app实例
const app = createApp(App);

// 挂载element组件库
app.use(ElementPlus).use(router).mount('#app');
