<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 10:31:17
 * @LastEditTime: 2025-11-05 10:37:15
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 测试attrs数据的响应式的组件
-->
<template>
  <div>
    <h3>直接在template使用$attrs:{{ $attrs }}</h3>
    <h3>使用useAttrs获取的数据:{{ attrs }}</h3>
    <h3>直接解构useAttrs获取的数据:{{ count1 }}</h3>
    <h3>使用toRefs得到响应式数据:{{ count2 }}</h3>
    <h3>使用toRef得到响应式数据:{{ count3 }}</h3>
  </div>
</template>

<script setup lang="ts">
// 获取当前组件上的所有属性
const attrs = useAttrs();

// 直接解构得到数据
const { count: count1 } = attrs;

// 使用toRefs得到响应式数据
const { count: count2 } = toRefs(attrs);

// 使用toRef得到响应式数据
const count3 = toRef(attrs, 'count');
</script>
<script lang="ts">
export default { name: 'testAttrs' };
</script>

<style lang="scss" scoped></style>
