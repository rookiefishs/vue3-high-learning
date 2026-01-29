<!--
 * @Author: wangZhiyu <w3209605851@163.com>
 * @Date: 2024-06-06 22:07:22
 * @LastEditTime: 2025-11-03 16:26:36
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 修改ref全局变量
-->
<template>
  <div>
    <h2>
      组件2
      <button @click="changeCount" style="font-size: 20px; padding: 0 10px">修改count</button>
    </h2>
  </div>
</template>

<script setup lang="ts">
// 导入ref数据
import { count } from '../utils/global';

// 修改ref全局变量
const changeCount = () => count.value++;
</script>
<script lang="ts">
export default { name: 'components2' };
</script>

<style lang="scss" scoped></style>
