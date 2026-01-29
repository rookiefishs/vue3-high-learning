<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 14:51:42
 * @LastEditTime: 2025-11-05 16:55:14
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 拖拽组件封装Vue组合式函数
-->
<template>
  <div>
    <h3>拖拽组件封装Vue组合式函数</h3>
    <div class="data">
      <ul class="list" ref="listRef">
        <li class="item" v-for="item in list">{{ item.name }}</li>
      </ul>
      <div class="dataArea">{{ JSON.stringify(list) }}</div>
    </div>
    {{}}
  </div>
</template>

<script setup lang="ts">
// 自定义的封装Vue组合式函数
import { useSortable } from './hooks/useSortable';

// 列表dom实例
const listRef = useTemplateRef('listRef');

// 列表数据
let list = ref([
  { id: 1, name: '小王' },
  { id: 2, name: '小李' },
  { id: 3, name: '小孙' },
  { id: 4, name: '小陈' },
]);

// 使用自定义的封装Vue组合式函数,并且获取拖拽实例
const instance = useSortable(listRef, list, { animation: 500, onUpdate: () => console.log('我是在vue文件中监听的') });

// 3s后打印instanceof实例
setTimeout(() => {
  console.log('instance==>', instance?.value);
}, 3000);
</script>
<script lang="ts">
export default { name: '拖拽组件封装Vue组合式函数' };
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
