/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-29 14:51:17
 * @LastEditTime: 2025-10-29 15:25:07
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 手动实现useTemplateRef
 */
import { shallowRef, getCurrentInstance } from 'vue';

// TODO:使用weakSet记录当前已经初始化过vm.refs了,所以不能再次将vm.refs置为空对象
const set = new WeakSet();

/**
 * 自定义的useTemplateRef
 * @param {string} key 要获取的ref名称
 * @returns {ShallowRef} 返回一个shallowRef,用于存储和响应式更新ref值
 */
export function useTemplateRef2(key: string): globalThis.ShallowRef<any> {
  // TODO:shallowRef的作用:创建一个浅层的响应式引用,只对.value本身的变化进行响应
  // TODO:创建一个shallowRef容器,用于存储模板ref的值,这里使用shallowRef是因为不需要监听ref内部属性的变化,只需要监听ref的挂载状态即可,所以就可以减少额外的性能开销
  const container = shallowRef();
  // TODO:使用getCurrentInstance方法获取当前组件的实例
  const vm = getCurrentInstance();
  // TODO:vm.refs包含了当前组件的所有ref
  console.log(vm.refs, 'vm.refs');

  // 检查当前组件实例是否已经初始化过
  if (!set.has(vm)) {
    // TODO:因为vm.refs最初默认是一个冻结的对象(即使用Object.freeze处理的对象),当后续某一个dom绑定ref之后,才会从冻结对象替换为正常的对象,所以如果直接上来就使用Object.defineProperty的话,是会报错的,因为Object.defineProperty无法监听被冻结对象的修改,所以这里默认将vm.refs变成一个空对象,以便后续进行监听ref的变化的处理
    vm.refs = {};

    // TODO:set中添加vm,标识已经初始化了,避免下次依旧将vm.refs置为空对象
    set.add(vm);
  }

  Object.defineProperty(vm.refs, key, {
    // 监听获取指定的key的ref,触发获取指定的ref的时候,直接返回保存的ref即可
    get() {
      return container.value;
    },
    // TODO:监听指定的key的ref的变化
    set(value) {
      console.log(`监听的${key}的ref发生了变化:`, value);
      // 这里的value就是使用useTemplateRef2方法时需要获取到的目标ref了
      container.value = value;
    },
  });

  // 返回最终的ref
  return container;
}
