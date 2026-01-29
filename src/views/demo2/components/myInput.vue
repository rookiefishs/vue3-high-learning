<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-29 10:52:13
 * @LastEditTime: 2025-10-29 14:23:40
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 二次封装el-input组件
-->
<template>
  <div>
    <h1>深层二次封装组件:</h1>
    <!-- 直接使用el-input组件 -->
    <!-- <el-input v-bind="$attrs"></el-input> -->

    <!-- TODO:使用h函数创建el-input组件 -->
    <!-- TODO:h函数:是vue提供的函数,用于创建虚拟节点 -->
    <!-- ElInput参数:要渲染的组件 -->
    <!-- $attrs参数:要绑定的属性和事件 -->
    <!-- $slots参数:要绑定的插槽 -->
    <component :is="h(ElInput, { ...$attrs, ref: changeRef }, $slots)"></component>
  </div>
</template>

<!-- 组件二次封装需要注意的点:
  1.属性穿透使用
  2.事件穿透使用
  3.插槽穿透使用
  4.依旧可以正常使用ref操作被封装的组件(可以正常使用ref操作ElInput组件实例的方法)
  5.使用封装后的组件依旧有类型提示,方法提示等
 -->
<script setup lang="ts">
import { h, getCurrentInstance } from 'vue';
import type { ComponentInstance } from 'vue';
import { ElInput } from 'element-plus';

// TODO:使用useAttrs获取所有属性
const attrs = useAttrs();
console.log(attrs, 'attrs');

// TODO:使用useSlots获取所有插槽
const slots = useSlots();
console.log(slots, 'slots');

// 获取当前组件的实例
const vm = getCurrentInstance();

// TODO:定义ref,作为ref参数传递给elInput,因为changeRef是一个函数,在ElInput组件实例创建完毕后,会自动调用此函数,并且将ElInput组件实例作为参数传递给changeRef函数
const changeRef = (exposed: InstanceType<typeof ElInput> | null) => {
  // 这里的exposed是当前组件的实例
  console.log(exposed, 'exposed');
  // TODO:vm.exposed就等同于defineExpose暴露的方法,这里把所有的ElInput实例的方法都放到vm.exposed中,外部使用ref时,就可以直接调用这些方法了
  // TODO:等同于defineExpose({...exposed}),但是因为defineExpose无法在这里的函数内部中使用,所以使用vm.exposed = exposed;
  vm.exposed = exposed;
};

// TODO:暴露一个空对象,但是类型是ComponentInstance<typeof ElInput>,这样就可以让外部使用时,自动会有类型提示,方法提示等等了
defineExpose({} as ComponentInstance<typeof ElInput>);
</script>
<script lang="ts">
export default {
  name: 'myInput',
};
</script>

<style lang="scss" scoped></style>
