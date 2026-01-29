<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 16:54:17
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:14:19
-->
<template>
  <div class="box">
    <h2>shallowRef函数:此API只会给基本数据类型添加响应式,复杂数据类型不会添加响应式</h2>
    <h2>语法: shallowRef(基本数据类型) 返回: 添加了响应式的基本数据类型变量,如果是复杂数据类型将不会添加响应式</h2>
    <h4>
      基本数据类型使用shallowRef:{{ shallowRefNumber }}
      <button @click="basicData">基本数据类型修改</button>
    </h4>

    <h4>
      复杂数据类型使用shallowRef:{{ myShallowRef.num }}
      <button @click="complexData">复杂数据类型修改</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { shallowRef } from 'vue';

// 定义简单数据类型的响应式
const shallowRefNumber = shallowRef(123);

// 定义复杂数据类型的响应式(shallowRef不生效)
const myShallowRef = shallowRef({ num: 123 });

// 修改基本数据类型
const basicData = () => shallowRefNumber.value++;
// 修改复杂数据类型
const complexData = () => myShallowRef.num.value++;
</script>
<script lang="ts">
export default {
  name: 'shallowRef',
};
</script>

<style lang="scss" scoped></style>
