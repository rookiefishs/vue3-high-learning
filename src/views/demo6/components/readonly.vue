<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 19:16:27
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:31:34
-->
<template>
  <div class="box">
    <h2>readonly函数:此API只会给基本数据类型添加响应式,复杂数据类型不会添加响应式</h2>
    <h2>语法: readonly(响应式数据) 返回: 只读的数据 补充:修改readonly处理之后的响应式数据时,控制台会发出警告</h2>
    <h4>
      正常的响应式数据:{{ myReactive.age }}
      <button @click="editOrdinary">修改正常的响应式数据</button>
    </h4>
    <h4>
      只读的响应式数据:{{ myReadonly.age }}
      <button @click="editOnly">修改只读的响应式数据</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, readonly } from 'vue';

// 普通的响应式数据
const myReactive = reactive({ age: 132 });

// 将响应式变量改为只读变量
const myReadonly = readonly(myReactive);

// 修改正常的响应式数据
const editOrdinary = () => myReactive.age++;

// 修改只读的响应式数据(无法修改,并且在vscode编辑器中会显示报错: Cannot assign to 'age' because it is a read-only property.)
const editOnly = () => myReadonly.age++;
</script>
<script lang="ts">
export default {
  name: 'readonly',
};
</script>

<style lang="scss" scoped></style>
