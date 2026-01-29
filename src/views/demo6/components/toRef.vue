<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 16:40:45
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:18:54
-->
<template>
  <div class="box">
    <h2>toRef函数:此API可以将一些响应式的数据解构出来,并且解构出来的变量依旧存在响应式,直接解构响应式数据得到的变量会丢失响应式!</h2>
    <h2>语法: toRef(要解构的响应式变量,要解构的key值) 返回:返回解构出来并添加响应式的变量 补充:toRef转换出来的数据相当于ref格式的响应式数据</h2>

    <h4>直接解构,没有响应式:{{ ageNoReactive }}</h4>
    <h4>toRef解构,有响应式:{{ ageYesReactive }}</h4>
    <h4>
      <button @click="editData">修改age</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, toRef } from 'vue';

// 定义reactive类型的响应式数据
const myReactive = reactive({
  age: 18,
  name: 'wangzhiyu',
});

// 直接解构数据
const { age: ageNoReactive } = myReactive;

// 使用toRef解构数据
const ageYesReactive = toRef(myReactive, 'age');

// 修改原先的响应式数据
const editData = () => myReactive.age++;
</script>
<script lang="ts">
export default {
  name: 'toRef',
};
</script>

<style lang="scss" scoped></style>
