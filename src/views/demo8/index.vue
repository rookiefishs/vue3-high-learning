<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 13:57:43
 * @LastEditTime: 2025-11-04 14:38:42
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 父组件监听子组件的生命周期
-->
<template>
  <div>
    <h2>当前父组件生命周期:{{ fatherLife }}</h2>
    <h2>当前子组件生命周期:{{ childLife }}</h2>
    <h2>div生命周期:{{ divLife }}</h2>
    <h3>
      <!-- !:以下方式在文档中不存在 -->
       
      <!-- TODO:Vue2版本使用的方式 -->
      <!-- <child v-if="isChild" @hook:mounted="childMounted" /> -->

      <!-- TODO:Vue3版本使用的方式 -->
      <child v-if="isChild" @vue:mounted="childMounted" @vue:updated="childUpdated" @vue:unmounted="childUnmounted" />

      <!-- TODO:这种方式同样适用于普通的dom -->
      <div v-if="isChild" @vue:mounted="divMounted" @vue:updated="divUpdated" @vue:unmounted="divUnmounted">我是一个div</div>

      <myButton @click="reloadChild">重新加载子组件</myButton>
    </h3>
  </div>
</template>

<script setup lang="ts">
// 导入子组件
import child from './components/child.vue';
// 导入自定义按钮组件
import myButton from './components/myButton.vue';

// 当前父组件生命周期
const fatherLife = ref<string>('无');
// 当前子组件生命周期
const childLife = ref<string>('无');
// 自定义div生命周期
const divLife = ref<string>('无');

// 是否加载子组件
const isChild = ref<boolean>(true);

// 重新加载子组件
const reloadChild = async () => {
  // 设置关闭子组件
  isChild.value = false;
  return new Promise(resolve => {
    // 1.5s后打开子组件
    setTimeout(() => {
      isChild.value = true;
      resolve('');
    }, 1500);
  });
};

// 子组件挂载触发
const childMounted = () => (childLife.value = '子组件已挂载');
const childUpdated = () => (childLife.value = '子组件数据已更新');
const childUnmounted = () => (childLife.value = '子组件卸载');

// div挂载触发
const divMounted = () => (divLife.value = 'div已挂载');
const divUpdated = () => (divLife.value = 'div数据已更新');
const divUnmounted = () => (divLife.value = 'div卸载');

// 检测当前组件的生命周期
onMounted(() => (fatherLife.value = '父组件已挂载'));
onUpdated(() => (fatherLife.value = '父组件数据已更新'));
onUnmounted(() => (fatherLife.value = '父组件卸载'));
</script>
<script lang="ts">
export default { name: '父组件监听子组件的生命周期' };
</script>

<style lang="scss" scoped></style>
