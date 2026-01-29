<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 15:55:45
 * @LastEditTime: 2025-10-29 15:29:39
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 布局页面
-->
<template>
  <div class="layout-root">
    <!-- 返回按钮区域 -->
    <div class="back-area">
      <el-button :icon="Back" plain class="back-btn" @click="backHome" />
      <h3 class="route-name ml15">{{ route.name }}</h3>
    </div>

    <!-- demo区域 -->
    <div class="demo-area">
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup lang="ts">
// element icon
import { Back } from '@element-plus/icons-vue';
// VueRouter API
import { useRouter } from 'vue-router';
// 获取路由实例
const router = useRouter();
// 当前路由信息
const route = useRoute();

// 返回上一页
const backHome = () => router.back();
</script>

<style lang="scss" scoped></style>
