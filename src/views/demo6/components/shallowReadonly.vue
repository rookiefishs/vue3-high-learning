<!--
 * @Author: wangzhiyu
 * @Date: 2023-09-21 19:26:57
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @LastEditTime: 2025-11-03 15:10:54
-->
<template>
  <div class="box">
    <h2>shallowReadonly函数:此API只会给响应式数据的第一层属性添加只读,更深层次的修改依旧会触发响应式</h2>
    <h2>语法: shallowReadonly(响应式数据) 返回: 对象的最外层是只读的数据,更深层次依旧是响应式数据 补充:修改shallowReadonly处理之后的最外层变量时,控制台会发出警告</h2>
    <h4>
      响应式变量通过shallowReadonly处理之后的第一层变量:{{ myshallowReadonly.num }}
      <button @click="setOuterLayer">修改第一层变量</button>
    </h4>
    <h4>
      响应式变量通过shallowReadonly处理之后的更深层变量:{{ myshallowReadonly.test.num }}
      <button @click="setDeepData">修改更深层变量</button>
    </h4>
  </div>
</template>

<script setup lang="ts">
// 导入VueAPI
import { reactive, shallowReadonly } from 'vue';

// 定义响应式数据
const myReactive = reactive({
  num: 132,
  test: {
    num: 123,
  },
});

// 将响应式变量的最外层改为只读变量
const myshallowReadonly = shallowReadonly(myReactive);

// 修改外层数据
const setOuterLayer = () => myshallowReadonly.num++;
// 修改里层数据
const setDeepData = () => myshallowReadonly.test.num++;
</script>
<script lang="ts">
export default {
  name: 'shallowReadonly',
};
</script>

<style lang="scss" scoped></style>
