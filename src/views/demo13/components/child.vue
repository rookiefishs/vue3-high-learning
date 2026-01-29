<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 14:08:56
 * @LastEditTime: 2025-11-05 17:24:44
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用自定义useVModel的子组件
-->
<template>
  <div class="childBox">
    <h3>当前v-model绑定的数据:{{ model }}</h3>
    <el-input v-model="model"></el-input>
    <el-button @click="changeModel">修改父组件绑定的v-model</el-button>
  </div>
</template>

<script setup lang="ts">
// 导入自定义的useVModel方法
import useVModel from '../hooks/useVModel';

// 获取父组件绑定进来的v-model
const props = defineProps(['modelValue']);

// 抛出事件,更新v-model绑定的数据
const emit = defineEmits(['update:modelValue']);

// 获取v-model绑定的数据(可以随意修改此数据,会直接抛出事件,更新父组件的数据)
const model = useVModel(props, 'modelValue', emit);

// 修改父组件绑定的v-model数据
const changeModel = () => {
  if (model.value.key) model.value.key.key.name = 'aaa';
  else model.value++;
};
</script>
<script lang="ts">
export default { name: 'child' };
</script>

<style lang="scss" scoped>
.childBox {
  width: 50%;
  padding: 10px;
  margin: 5px;
  border: 3px solid red;
  box-sizing: border-box;
  border-radius: 5px;
}
</style>
