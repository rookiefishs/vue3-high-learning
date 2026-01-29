<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 20:08:15
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:00:45
-->
<template>
  <div class="box">
    <h2>markRaw函数:此API用于在Vue3标记一个对象,使其永远不会转换为响应式对象的函数。但是需要注意markRaw返回的对象与所处理的响应式对象所使用的引用地址是相同的</h2>
    <h2>语法: markRaw(响应式对象) 返回: 标记为永远不会转换为响应式对象的一个对象</h2>
    <h3>注意点1: 这个对象和原来处理的响应式对象所使用的是同一个内存地址,这也就导致了当原先的响应式对象修改时,这里通过markRaw处理得到的对象也会被修改,因为他们使用的是同一个内存地址,所以推荐使用markRaw处理后重新赋值给原先的响应式对象,将其原先的响应式对象覆盖掉</h3>
    <h3>注意点2: 这里说的移除响应式并不是指数据不更新了,只是数据依旧更新,只是模板不会根据此数据的更新而重新渲染了</h3>

    <h4>
      reactive数据:{{ myReactive }}
      <button @click="editData1">修改数据</button>
    </h4>
    <h4>
      markRaw修改为原始非响应式版本数据:{{ myMarkRaw }}
      <button @click="editData2">修改数据</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, markRaw } from 'vue';

let baseData = { name: '小李', age: 18 };

// 定义一个reactive响应式数据
let myReactive = reactive(baseData);

// 定义一个不会被响应式处理的数据
let myMarkRaw = reactive(markRaw(baseData));

// 修改数据
const editData1 = () => myReactive.age++;

// 修改数据
const editData2 = () => myMarkRaw.age++;
</script>
<script lang="ts">
export default {
  name: 'markRaw',
};
</script>

<style lang="scss" scoped></style>
