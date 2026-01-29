<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-31 10:05:58
 * @LastEditTime: 2025-10-31 14:10:13
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 模拟加载大量数据的组件
-->
<template>
  <div class="list">
    <div class="item" v-for="item in 5000" :key="item"></div>
  </div>
</template>

<script setup lang="ts"></script>
<script lang="ts">
export default {
  name: 'HearyComp',
};
</script>

<style lang="scss" scoped>
.list {
  width: 32.5%;
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  border: 3px solid red;
  border-radius: 5px;
  padding: 1px;
  box-sizing: border-box;
  margin: 5px;
  .item {
    width: 5px;
    height: 3px;
    border: 1px solid green;
    margin: 0.1em;
  }
}
</style>
