<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 16:13:22
 * @LastEditTime: 2025-11-04 16:43:18
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 实现拖拽无渲染组件
-->
<template>
  <div>
    <h2>实现拖拽无渲染组件</h2>
    <div class="data">
      <!-- TODO:使用自定义的无渲染组件 -->
      <VueSortable ref="sortableRef" v-model="list" class="list" :animation="200">
        <li class="item" v-for="item in list">{{ item.name }}</li>
      </VueSortable>
      <div class="dataArea">{{ JSON.stringify(list) }}</div>
    </div>

    <vue-sortable></vue-sortable>
  </div>
</template>

<script setup lang="ts">
// 导入自定义的无渲染拖拽组件
import VueSortable from './components/vue-sortable.vue';

// 列表数据
let list = ref([
  { id: 1, name: '小王' },
  { id: 2, name: '小李' },
  { id: 3, name: '小孙' },
  { id: 4, name: '小陈' },
]);

// 获取拖拽实例
const sortableRef = useTemplateRef('sortableRef');

onMounted(() => console.log(sortableRef.value));
</script>
<script lang="ts">
export default { name: '实现拖拽无渲染组件' };
</script>

<style lang="scss" scoped>
.data {
  display: flex;
  width: 300px;
  .list {
    list-style: none;
    .item {
      width: 150px;
      height: 50px;
      line-height: 50px;
      background-color: yellow;
      margin: 10px;
      border-radius: 5px;
      font-size: 20px;
      text-align: center;
      cursor: pointer;
    }
  }
  .dataArea {
    width: 100%;
    margin: 10px;
    font-size: 20px;
  }
}
</style>
