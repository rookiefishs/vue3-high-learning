<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-03 14:28:05
 * @LastEditTime: 2025-11-03 15:27:51
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: Vue响应式数据的新API
-->
<template>
  <div>
    <readonly />
    <mark-raw />
    <is-readonly />
    <is-ref />
    <is-proxy />
    <is-reactive />
    <shallow-reactive />
    <shallow-readonly />
    <shallow-ref />
    <to-raw />
    <to-ref />
    <to-refs />
  </div>
</template>

<script setup lang="ts">
import readonly from './components/readonly.vue';
import isReadonly from './components/isReadonly.vue';
import isRef from './components/isRef.vue';
import markRaw from './components/markRaw.vue';
import isProxy from './components/isProxy.vue';
import isReactive from './components/isReactive.vue';
import shallowReactive from './components/shallowReactive.vue';
import shallowReadonly from './components/shallowReadonly.vue';
import shallowRef from './components/shallowRef.vue';
import toRaw from './components/toRaw.vue';
import toRef from './components/toRef.vue';
import toRefs from './components/toRefs.vue';
</script>
<script lang="ts">
export default { name: 'Vue响应式数据的新API' };
</script>

<style lang="scss" scoped>
.box {
  border: 1px solid red;
  margin: 5px;
  padding: 5px;
  border-radius: 5px;
}
</style>
