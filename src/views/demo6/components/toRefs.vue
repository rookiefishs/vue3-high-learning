<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 16:40:42
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-04 14:01:58
-->
<template>
  <div class="box">
    <h2>toRefs函数:此API和toRef作用基本相同,唯一的区别是toRef是将响应式对象中的某个key单独抽离为响应式数据使用,toRefs是将一个对象的所有属性都变成响应式数据</h2>
    <h2>语法: toRefs(需要给属性添加响应式的对象) 返回:添加响应式对象之后的对象(注意这里返回的对象并不是响应式对象,只是这个对象的所有属性是响应式对象,所以推荐解构后使用)</h2>
    <h3>toRefs中的age:{{ toRefsAge }}</h3>
    <h3>toRefs中的name:{{ toRefsName }}</h3>
    <h3>
      <button @click="editData">修改name与age</button>
    </h3>
    <hr />
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, toRefs } from 'vue';

// 创建reactive响应式数据
const myReactive = reactive({
  age: 19,
  name: 'wangzhiyu',
});

// 使用toRefs结构数据
const { age: toRefsAge, name: toRefsName } = toRefs(myReactive);

// 修改数据
const editData = () => {
  toRefsAge.value = 20;
  toRefsName.value = 'wangzhiyu123';
};
</script>
<script lang="ts">
export default {
  name: 'toRefs',
};
</script>

<style lang="scss" scoped></style>
