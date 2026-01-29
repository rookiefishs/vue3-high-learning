<!--
 * @Author: wangzhiyu
 * @Date: 2023-09-21 23:23:16
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 14:57:38
-->
<template>
  <div class="box">
    <h2>isReadonly:此API可以用来判断一个数据是否是readonly处理过的数据</h2>
    <h2>语法: isReadonly(判断是否是readonly处理过的数据) 返回:如果是readonly处理过的数据就返回true,反之则返回false</h2>

    <h4>reactive数据: {{ isReadonly1 }}</h4>
    <h4>ref数据: {{ isReadonly2 }}</h4>
    <h4>readonly数据: {{ isReadonly3 }}</h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { isReadonly, reactive, ref, readonly } from 'vue';

// 自定义reactive响应式数据
const myReactive = reactive({ age: '123' });
// 判断自定义reactive响应式数据是否为只读数据
const isReadonly1 = isReadonly(myReactive);

// 自定义ref响应式数据
const myRef = ref({ age: '123' });
// 判断自定义ref响应式数据是否为只读数据
const isReadonly2 = isReadonly(myRef);

// 创建一个只读的自定义数据
const myReadonly = readonly({ age: 123 });
// 判断上方创建的只读的自定义数据是否为只读类型
const isReadonly3 = isReadonly(myReadonly);
</script>
<script lang="ts">
export default {
  name: 'isReadonly',
};
</script>

<style lang="scss"></style>
