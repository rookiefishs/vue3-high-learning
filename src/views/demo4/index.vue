<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-29 14:31:00
 * @LastEditTime: 2025-10-31 14:09:50
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用defer优化Vue加载白屏时间
-->
<template>
  <div>
    <h1>模拟加载大量数据</h1>
    <div class="container">
      <template v-for="item in 100" :key="item">
        <heary-comp v-if="defer(item)" />
      </template>
    </div>
  </div>
</template>

<script setup lang="ts">
// 导入模拟加载大量数据的组件
import HearyComp from './components/HearyComp.vue';

// 导入自定义的defer方法
import useDefer from './hooks/useDefer';

// 首先使用useDefer得到defer函数(此函数用于判断当前是否可渲染),并默认开始获取当前的帧数
const defer = useDefer();
</script>
<script lang="ts">
export default { name: '使用defer优化Vue加载白屏时间' };
</script>

<style lang="scss" scoped>
.container {
  display: flex;
  flex-wrap: wrap;
}
</style>
