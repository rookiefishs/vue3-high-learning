<!--
* @Author:WangZhiYu
* @Date: 2023/09/21 16:44:25
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-04 14:35:49
-->
<template>
  <div class="box">
    <h2>shallowReactive函数:此API可以给一个对象最外层属性添加响应式,更深层次的则不会添加响应式</h2>
    <h2>语法: shallowReactive(对象) 返回: 返回一个对象,这个对象的最外层属性都添加了响应式,更深层次的则没有添加响应式 补充:每次修改最外层属性,都会响应式的更新整个对象,同时更深层次的属性也会被更新,但是只更新更深层次的对象是不会触发整个对象的更新的</h2>
    <h4>
      对象最外层属性:{{ myShallowReactive.dogAge }}
      <button @click="setOuterLayer">修改最外层属性</button>
    </h4>
    <h4>
      对象更深层次的属性:{{ myShallowReactive.youInfo.age }}
      <button @click="setDeepData">修改更深层次的属性</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { shallowReactive } from 'vue';

// 定义只有最外层有响应式,内层没有响应式的响应式对象
const myShallowReactive: any = shallowReactive({
  dogAge: '18',
  youInfo: {
    age: 5,
    name: 'null',
  },
});

// 修改外层数据
const setOuterLayer = () => myShallowReactive.dogAge++;
// 修改里层数据
const setDeepData = () => myShallowReactive.youInfo.age++;
</script>
<script lang="ts">
export default {
  name: 'shallowReactive',
};
</script>

<style lang="scss" scoped></style>
