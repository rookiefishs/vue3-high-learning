<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 16:23:10
 * @LastEditTime: 2025-10-28 17:14:16
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 自定义button(附带loading控制)
-->
<template>
  <!-- TODO: $attrs包含了所有放在此组件上的属性 -->
  <!-- 情况1:如果根标签就是el-button,则不需要使用 v-bind="$attrs" ,将数据全部继承到el-button中,因为默认属性会直接放到el-button上 -->
  <!-- <el-button v-bind="$attrs">
    <slot></slot>
  </el-button> -->

  <!-- 情况2:如果根标签不是el-button,则需要使用 v-bind="$attrs" ,将所有传递给此组件的属性,放到el-button上,方便在组件外部操作el-button -->
  <div class="demo-button1">
    <!-- 使用omit属性将onClick属性以及重复属性移除 -->
    <!-- 1.因为这里已经自己绑定了一个点击事件handleClick,如果使用此组件时再次传入一个点击事件,则会触发多次点击事件 -->
    <!-- 2.移除class以及id属性等等,避免设置的组件样式也应用到这里的el-button中(最好使用此组件时使用样式隔离,避免css属性重复) -->
    <el-button v-bind="omit($attrs, ['onClick', 'id', 'class', 'style'])" :loading="loading" @click="handleClick">
      <!-- 设置一个默认插槽,存放按钮的文字内容部分 -->
      <slot></slot>
    </el-button>
    <div>补充点(所有放在此组件上的属性):{{ $attrs }}</div>
  </div>
</template>

<script setup lang="ts">
// 导入lodash的omit函数(此函数用于移出对象中的指定属性)
import { omit } from 'lodash-es';

// 导入useAttrs函数
import { useAttrs } from 'vue';

// TODO: defineOptions是一个编译时宏,用于在<script setup>中定义组件的配置
// 使用defineOptions定义组件的配置
defineOptions({
  // 设置组件名称,方便在父组件中引用
  name: 'myButton',
  // 设置组件不会自动将父组件传递的属性应用到根标签上(即在调用此组件时,绑定的属性不会继承到el-button上,这里是为了避免在组件是绑定的click事件集成到demo-button1中,不然每次点击事件,都会因为冒泡而导致父组件的点击事件也被触发,也就会触发两次了)
  inheritAttrs: false,
});

// 控制此按钮组件的loading的开启/关闭
const loading = ref<boolean>(false);

// 在js部分获取所有放在此组件上的属性
const attrs: any = useAttrs();
console.log('attrs:', attrs);

// 监听组件的按钮的点击事件
const handleClick = async () => {
  // 打开loading
  loading.value = true;
  try {
    // 调用父组件传递进来的点击事件(使用?.可选链,避免没有传入点击事件)
    await attrs.onClick?.();
  } finally {
    // 关闭loading
    loading.value = false;
  }
};
</script>
<script lang="ts">
export default {
  name: 'myButton',
};
</script>

<style lang="scss" scoped>
.demo-button1 {
  border: 1px solid red;
  padding: 10px;
  border-radius: 5px;
  margin: 10px 0;
}
</style>
