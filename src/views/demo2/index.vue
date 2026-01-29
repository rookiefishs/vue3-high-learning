<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-29 10:30:32
 * @LastEditTime: 2025-10-29 14:27:27
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 深层二次封装组件
-->
<template>
  <div>
    <!-- 添加自定义的属性 -->
    <myInput ref="customInput" v-model="modelValue" placeholder="请输入内容">
      <!-- 自定义插槽 -->
      <template #prepend>前缀</template>
      <template #append>后缀</template>
      <template #suffix>/尾部内容</template>
      <template #prefix>头部内容\</template>
    </myInput>
    <div>input内容:{{ modelValue }}</div>
  </div>
</template>

<script setup lang="ts">
import myInput from './components/myInput.vue';

// input内容
const modelValue = ref('我是默认值');
// 定义ref,操作被封装的组件
const customInput = ref(null);

onMounted(() => {
  // 1.5s后自动清除input的内容
  setTimeout(() => {
    customInput.value?.clear();
  }, 1500);
});
</script>
<script lang="ts">
export default { name: '深层二次封装组件' };
</script>

<style lang="scss" scoped></style>
