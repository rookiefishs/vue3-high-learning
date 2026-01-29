<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 23:13:16
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:32:22
-->
<template>
  <div class="box">
    <h2>isReactive:此API可以用来判断一个数据是否是reactive响应式数据</h2>
    <h2>语法: isReactive(响应式对象) 返回:如果是reactive格式的响应式数据就返回true,反之则返回false</h2>
    <h4>reactive数据:{{ isReactive1 }}</h4>
    <h4>ref数据:{{ isReactive2 }}</h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { isReactive, reactive, ref } from 'vue';

// 定义一个reactive响应式数据
const myReactive = reactive({ age: '123' });
// 判断数据是否为reactive类型的响应式数据
const isReactive1 = isReactive(myReactive);

// 定义一个ref响应式数据
const myRef = ref({ age: '123' });
// 判断数据是否为reactive类型的响应式数据
const isReactive2 = isReactive(myRef);
</script>
<script lang="ts">
export default {
  name: 'isReactive',
};
</script>

<style lang="scss" scoped></style>
