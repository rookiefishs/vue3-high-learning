<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 23:13:16
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-04 14:01:33
-->
<template>
  <div class="box">
    <h2>isRef:此API可以用来判断一个数据是否是ref响应式数据</h2>
    <h2>语法: isRef(响应式对象) 返回:如果是ref格式的响应式数据就返回true,反之则返回false</h2>
    <h4>reactive数据myReactive:{{ isRef1 }}</h4>
    <h4>ref数据myRef:{{ isRef2 }}</h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { isRef, reactive, ref } from 'vue';

// 创建reactive响应式数据
const myReactive = reactive({ age: '123' });
// 判断上方创建的reactive响应式数据是否为ref响应式数据
const isRef1 = isRef(myReactive);

// 创建ref响应式数据
const myRef = ref({ age: '123' });
// 判断上方创建的ref响应式数据是否为ref响应式数据
const isRef2 = isRef(myRef);
</script>
<script lang="ts">
export default {
  name: 'isRef',
};
</script>

<style lang="scss" scoped></style>
