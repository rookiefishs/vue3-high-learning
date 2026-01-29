<!--
 * @Author:WangZhiYu
 * @Date: 2023/09/21 19:42:13
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:16:40
-->
<template>
  <div class="box">
    <h2>toRaw函数:此API会使原本响应式的数据改为原始非响应式版本的数据</h2>
    <h2>语法: toRaw(响应式数据) 返回: 原始非响应式版本的数据 补充:修改toRaw所引用的响应式数据时,生成的原始非响应式版本的数据也会被随之修改,因为响应式数据也会影响toRaw,但是修改toRaw之后的数据,则不会触发响应式,因为这里的数据已经是原始非响应式版本的数据了</h2>
    <h2>toRaw会返回一个新的对象,这个对象就是原始非响应式版本的数据</h2>

    <h4>
      响应式数据:{{ myReactive.num }}
      <button @click="reactiveData">修改响应式数据</button>
    </h4>
    <h4>
      使用了toRaw修改为原始非响应式版本数据:{{ myToRaw.num }}
      <button @click="toRawData">修改使用了toRaw修改为原始非响应式版本数据</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, toRaw } from 'vue';

// 定义reactive响应式数据
const myReactive = reactive({ num: 132 });

// 使用toRaw移除响应式后的数据
const myToRaw = toRaw(myReactive);

// 修改响应式数据
const reactiveData = () => myReactive.num++;
// 修改使用了toRaw修改为原始非响应式版本数据
const toRawData = () => myToRaw.num++;
</script>
<script lang="ts">
export default {
  name: 'toRaw',
};
</script>

<style lang="scss" scoped></style>
