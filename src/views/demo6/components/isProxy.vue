<!--
 * @Author: wangzhiyu
 * @Date: 2023-09-21 23:26:41
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:32:14
-->
<template>
  <div class="box">
    <h2>isProxy:此API可以用来判断一个数据是否是reactive或者readonly处理过的</h2>
    <h2>语法: isProxy(判断是否是readonly和reactive处理过的数据) 返回:如果是readonly和readonly处理过的数据就返回true,反之则返回false</h2>
    <h4>reactive数据myReactive: {{ isProxy1 }}</h4>
    <h4>ref数据myRef: {{ isProxy2 }}</h4>
    <h4>readonly数据myReadonly: {{ isProxy3 }}</h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { isProxy, reactive, ref, readonly } from 'vue';

// 定义一个reactive响应式数据
const myReactive = reactive({ age: '123' });
// 判断上方定义的reactive响应式数据是否是reactive或者readonly处理过的
const isProxy1 = isProxy(myReactive);

// 定义一个ref响应式数据
const myRef = ref({ age: '123' });
// 判断上方定义的ref响应式数据是否是reactive或者readonly处理过的
const isProxy2 = isProxy(myRef);

// 定义一个readonly响应式数据
const myReadonly = readonly({ age: 123 });
// 判断上方定义的readonly响应式数据是否是reactive或者readonly处理过的
const isProxy3 = isProxy(myReadonly);
</script>
<script lang="ts">
export default {
  name: 'isProxy',
};
</script>

<style lang="scss" scoped></style>
