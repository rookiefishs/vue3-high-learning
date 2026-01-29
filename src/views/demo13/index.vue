<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 11:10:05
 * @LastEditTime: 2025-11-05 17:24:57
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: useVModel的实现原理
-->
<template>
  <h2>useVModel的实现原理</h2>
  <child v-model="count1" />
  <child v-model="count2" />
</template>

<script setup lang="ts">
// 导入子组件
import child from './components/child.vue';

// 定义绑定v-model的数据
const count1 = ref({ name: 123, key: { name: 345, key: { name: 456 } } });
const count2 = ref<number>(0);
</script>
<script lang="ts">
export default { name: 'useVModel的实现原理' };
</script>

<style lang="scss" scoped></style>
