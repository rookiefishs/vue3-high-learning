<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 14:10:12
 * @LastEditTime: 2025-11-05 10:05:17
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 优雅的封装loading
-->
<template>
  <div>
    <div>接口返回的数据:{{ state }}</div>
    <div>正常情况下的带加载的button</div>
    <el-button type="primary" :loading="loading" @click="onClickOld">获取数据1</el-button>
    <br />
    <br />
    <div>封装后的带加载的button(依旧可以自定义el-button的属性)</div>
    <div>
      <my-button type="primary" @click="onClickNew" :test="index">获取数据2</my-button>
      <my-button type="warning" @click="onClickNew">获取数据3</my-button>
      <my-button type="danger" @click="onClickNew">获取数据4</my-button>
      <my-button type="success" @click="onClickNew">获取数据5</my-button>
      <my-button type="info" @click="onClickNew">获取数据6</my-button>
      <my-button @click="onClickNew">获取数据7</my-button>
      <my-button type="primary" plain @click="onClickNew">获取数据8</my-button>
    </div>
  </div>
</template>

<script lang="ts" setup>
// 导入自定义的button
import myButton from './components/myButton.vue';

// 模拟数据
const state = ref<string>('');

// 控制按钮loading的开启/关闭
const loading = ref<boolean>(false);

// 模拟加载数据方法
const loadData = () => {
  return new Promise(resolve => {
    setTimeout(() => resolve('模拟数据'), 1500);
  });
};

// 监听按钮的点击(正常情况下)
const onClickOld = async () => {
  // 清除数据
  state.value = '';
  // 开启loading
  loading.value = true;
  try {
    // 等待数据加载
    state.value = (await loadData()) as string;
  } finally {
    // 关闭loading
    loading.value = false;
  }

  console.log('old按钮被点击');
};

// 监听按钮的点击(封装组件情况下)
const onClickNew = async () => {
  // 清除数据
  state.value = '';
  // 等待数据加载
  state.value = (await loadData()) as string;
  console.log('new按钮被点击');
};

let index = ref(1);

setInterval(() => index.value++, 1000);
</script>

<script lang="ts">
export default { name: '优雅的封装loading' };
</script>

<style lang="scss" scoped></style>
