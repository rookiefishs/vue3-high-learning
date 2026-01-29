<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-03 16:17:37
 * @LastEditTime: 2025-11-03 16:25:42
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: ref作为全局变量小技巧
-->
<template>
  <div>
    <com1 />
    <com2 />
  </div>
</template>

<script setup lang="ts">
import com1 from './components/components1.vue';
import com2 from './components/components2.vue';
</script>
<script lang="ts">
export default { name: 'ref作为全局变量小技巧' };
</script>

<style lang="scss" scoped></style>
