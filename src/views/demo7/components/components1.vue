<!--
 * @Author: wangZhiyu <w3209605851@163.com>
 * @Date: 2024-06-06 22:07:17
 * @LastEditTime: 2025-11-03 16:25:32
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 显示ref数据组件
-->
<template>
  <div>
    <h2>组件1 显示全局变量的ref:{{ count }}</h2>
  </div>
</template>

<script setup lang="ts">
// 导入ref数据
import { count } from '../utils/global';
</script>
<script lang="ts">
export default { name: 'components1' };
</script>

<style lang="scss" scoped></style>
