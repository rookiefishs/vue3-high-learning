<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 15:53:15
 * @LastEditTime: 2025-10-29 10:19:50
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 主页
-->
<template>
  <div class="demoList">
    <el-card class="demoItem" body-class="demoCard" shadow="hover" v-for="(item, i) in routes" @click="goPath(item.path)">demo{{ i + 1 }}:{{ item.name }}</el-card>
  </div>
</template>
<script setup lang="ts">
// VueRouter API
import { useRouter } from 'vue-router';

// 获取路由实例
const router = useRouter();

// 获取所有的案例路由
const routes = router.getRoutes().filter(item => item.path.includes('demo'));

// 跳转至案例页面
const goPath = (path: string) => router.push(path);
</script>

<style scoped></style>
