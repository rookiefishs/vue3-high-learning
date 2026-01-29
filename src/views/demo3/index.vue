<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-29 14:31:00
 * @LastEditTime: 2025-11-04 14:03:51
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用useTemplateRef获取ref实例(包括原理理解)
-->
<template>
  <div>
    <h1>使用useTemplateRef获取ref实例</h1>
    <el-button ref="btn1">正常获取ref</el-button>
    <el-button ref="btn2">使用useTemplateRef获取ref</el-button>
    <el-button ref="btn3">使用自定义的useTemplateRef获取ref</el-button>
    <div>btn1:{{ btn1 }}</div>
    <div>btn2:{{ btn2 }}</div>
    <div>btn3:{{ btn3 }}</div>
  </div>
</template>

<script setup lang="ts">
// TODO: useTemplateRef方法是Vue3.5新出的一个API,用于获取指定DOM的ref实例
import { useTemplateRef } from 'vue';
// 导入自己实现的useTemplateRef方法,更好的理解useTemplateRef方法实现的原理
import { useTemplateRef2 } from './useTemplateRef';

// TODO:使用原始的方式导入ref,没有类型提示,编写的时候需要变量名与ref绑定的名称一一对应
const btn1 = ref<HTMLElement | null>(null);

// TODO:使用自定义的useTemplateRef方法获取ref,更好的理解useTemplateRef方法的实现原理
const btn2 = useTemplateRef2('btn2');

// TODO:使用Vue自带的useTemplateRef方法获取ref,获取之后自带类型提示,并且编写规范,推荐使用这种方式
const btn3 = useTemplateRef('btn3');

onMounted(() => {
  console.log(btn1.value, 'btn1');
  console.log(btn2.value, 'btn2');
  console.log(btn3.value, 'btn3');
});
</script>
<script lang="ts">
export default { name: '使用useTemplateRef获取ref实例(包括原理理解)' };
</script>

<style lang="scss" scoped></style>
