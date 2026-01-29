/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 14:18:32
 * @LastEditTime: 2025-11-04 16:28:04
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 路由
 */
import { createRouter, createWebHashHistory } from 'vue-router';
// 显式导入类型
import type { RouteRecordRaw } from 'vue-router';

// 导入布局组件
import layout from '@/views/layout/index.vue';

// 设置modules的类型
type Modules = Record<string, any>;

// 获取src/views目录下的所有vue文件
const modules: Modules = import.meta.glob('../views/demo*/index.vue', { eager: true });

// 调整顺序
const modulesArr = Object.keys(modules).sort((a, b) => {
  const numA = parseInt(a.match(/demo(\d+)/)[1]);
  const numB = parseInt(b.match(/demo(\d+)/)[1]);
  return numA - numB;
});

// 循环生成所有案例路由
const routerItem: RouteRecordRaw[] = modulesArr.map((key, i) => {
  let item = modules[key];
  return { path: `/demo${i + 1}`, name: item.default.name, component: () => item.default };
});

// 静态路由列表
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/home/index.vue'),
  },
  {
    path: '/',
    name: 'layout',
    component: layout,
    // 在布局组件下添加子案例路由
    children: routerItem,
  },
];

// 创建路由实例
const router = createRouter({
  // history模式:createWebHistory hash模式:createWebHashHistory
  history: createWebHashHistory('/dist'),
  routes,
});

export default router;
