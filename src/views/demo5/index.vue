<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-31 14:18:14
 * @LastEditTime: 2025-11-04 14:04:14
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: Vue响应式原理
-->
<template>
  <div>
    <h1>Vue官方的ref方法和effect方法实现:{{ count1 }}</h1>
    <h1>自定义的ref方法和effect方法实现:{{ count2 }}</h1>
  </div>
</template>

<script setup lang="ts">
// 导入Vue官方的ref和effect函数
import { ref, effect } from 'vue';

// 导入自定义的ref和effect函数
import { ref1, effect1 } from './utils';

// TODO:什么是响应式?
// - 响应式数据发生变化,依赖此响应式数据的副作用函数重新执行
const count1 = ref(0);
const count2 = ref1(0);

// TODO:effect函数
// - effect会将传入的函数包装成一个响应式的副作用函数,当effect中使用的响应式数据变化后,副作用函数会自动重新执行
// - render,watch,watchEffect这些都是依赖于effect函数实现的(computed以前是依赖effect函数,现在不依赖了)
effect(() => console.log('count1===>', count1.value));
effect1(() => console.log('count2===>', count2.value));

// 每1s自动修改响应式数据,观察effect函数是否触发
let timer = setInterval(() => {
  count1.value++;
  count2.value++;
}, 1000);

// 离开页面自动清除定时器,避免内存泄露
onUnmounted(() => clearInterval(timer));
</script>
<script lang="ts">
export default { name: 'Vue响应式原理' };
</script>

<style lang="scss" scoped></style>
