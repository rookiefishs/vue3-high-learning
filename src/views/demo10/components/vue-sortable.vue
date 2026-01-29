<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 16:28:42
 * @LastEditTime: 2025-11-04 16:42:57
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 自定义的拖拽无渲染组件
-->
<template>
  <!-- TODO:无渲染组件即不提供dom渲染的组件,只实现功能 -->
  <!-- 定义一个根,用于sortablejs库处理 -->
  <div ref="container">
    <slot></slot>
  </div>
</template>

<script setup lang="ts">
// 自定义的封装Vue组合式函数
import { useSortable } from '../hooks/useSortable';

// 获取列表dom实例
const container = useTemplateRef('container');

// TODO:获取v-model绑定在此无渲染组件上的数据,并且因为使用的是defineModel,所以modelValue变化时,也会自动更新出去,修改绑定的v-model的数据,维护单向数据流
const modelValue = defineModel();

// 使用自定义的封装Vue组合式函数,并且获取拖拽实例
// TODO:使用useAttrs()获取所有绑定在此无渲染组件上的属性,作为拖拽实例的options参数
const instance = useSortable(container, modelValue, useAttrs());

// 抛出拖拽实例
defineExpose(instance);
</script>

<script lang="ts">
export default { name: 'VueSortable' };
</script>

<style lang="scss" scoped></style>
