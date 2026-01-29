<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 10:26:12
 * @LastEditTime: 2025-11-05 10:38:35
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用attrs数据时的响应式
-->
<template>
  <div>
    <h2>使用attrs数据时的响应式</h2>
    <testAttrs :count="count" />
    <el-button @click="changeCount">更新数据</el-button>
  </div>
</template>

<script setup lang="ts">
// 导入测试组件
import testAttrs from './components/testAttrs.vue';

// 传入测试组件的属性
const count = ref(1);

// 更新传入进去的数据
const changeCount = () => count.value++;
</script>
<script lang="ts">
export default { name: '使用attrs数据时的响应式' };
</script>

<style lang="scss" scoped></style>
