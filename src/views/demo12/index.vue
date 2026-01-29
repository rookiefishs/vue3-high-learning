<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 10:38:51
 * @LastEditTime: 2025-11-05 10:57:11
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用defineModel绑定v-model
-->
<template>
  <h2>使用defineModel绑定v-model</h2>
  <h3>
    <h3>当前数据:{{ count1 }}</h3>
    示例1:
    <child v-model="count1" />
  </h3>

  <h3>
    <h3>当前数据:{{ count2 }}</h3>
    示例2:
    <child v-model:count2="count2" />
  </h3>
</template>

<script setup lang="ts">
// 导入子组件
import child from './components/child.vue';

// v-model绑定的数据1
const count1 = ref(0);

// v-model绑定的数据2
const count2 = ref(0);
</script>
<script lang="ts">
export default { name: '使用defineModel绑定v-model' };
</script>

<style lang="scss" scoped></style>
