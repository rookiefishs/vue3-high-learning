<!--
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 10:43:34
 * @LastEditTime: 2025-11-12 17:52:21
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 使用defineModel绑定父组件的v-model的子组件
-->
<template>
  <el-button @click="changeModel">修改父组件传入的v-model数据</el-button>
</template>

<script setup lang="ts">
// TODO:defineModel的作用:
// - defineModel可以获取父组件v-model绑定的数据
// - 在以前的语法糖中,子组件使用modelValue(或其他变量名)接收v-model绑定的数据,使用emit(update:modelValue)更新数据
// - 使用defineModel可以直接完成这里的功能,此宏会返回一个响应式数据,子组件可以直接操作这个响应式数据,数据改变就会自动触发更新数据的函数

// TODO:直接为v-model的时候,defineModel不需要传入任何参数,默认绑定modelValue(v-model不指定时也是默认为modelValue)
const modelValue = defineModel<number>();

// TODO:如果父组件的v-model形式是:v-model:变量名="数据",那么在子组件中就可以在definedModel的第一个参数中指定v-model指定的变量名,即可绑定到
const count2 = defineModel<number>('count2');

// TODO:
// - 补充点1: 如果不需要指定v-model对应的变量名时,并且需要对v-model绑定的数据进行一些处理,可以使用如下方式,此方式可以限制v-model绑定的数据是number类型,并且默认值为0
// - - defineModel<number>({ type: Number, default: 0 });
// - - 例如上方的const modelValue = defineModel<number>(),可以直接为const modelValue = defineModel<number>({ type: Number, default: 0 });

// - 补充点2: 如果需要指定v-model对应的变量名时,并且需要对v-model绑定的数据进行一些处理,可以使用如下方式,此方式可以限制v-model绑定的数据是number类型,并且默认值为0
// - - defineModel<number>('变量名',{ type: Number, default: 0 });
// - - 例如上方的const count2 = defineModel<number>('count2'),可以直接为const count2 = defineModel<number>('count2',,{ type: Number, default: 0 })

// 修改v-model绑定的数据
const changeModel = () => {
  modelValue && modelValue.value++;
  count2 && count2.value++;
};
</script>
<script lang="ts">
export default { name: 'child' };
</script>
<style lang="scss" scoped></style>
