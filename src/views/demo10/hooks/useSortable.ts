/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 16:28:26
 * @LastEditTime: 2025-11-04 16:28:27
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 
 */
/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-04 14:53:07
 * @LastEditTime: 2025-11-04 16:05:44
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 手动封装的Vue组合式函数
 */
// 导入拖拽库
import Sortable from 'sortablejs';

// 导入VueAPI
import { onMounted, onUnmounted, shallowRef } from 'vue';

/**
 * 手动封装的Vue组合式函数
 * @param container 子元素需要拖拽的列表dom
 * @param list 拖拽元素列表数据
 * @param options 拖拽配置
 */
export function useSortable(container, list, options) {
  // TODO:定义响应式数据(只响应最外层,这里定义instance,是为了保存拖拽实例,在返回出去后,利用了对象地址不变的特性,可以让外部也可以获取到拖拽实例)
  const instance = shallowRef();
  
  // 监听组件挂载
  onMounted(() => {
    // 创建拖拽实例
    instance.value = Sortable.create(container.value, {
      // 导入传入的options配置
      ...(options || {}),
      // TODO:监听拖拽更新事件
      onUpdate(event) {
        // 如果传入的options中存在onUpdate事件,则调用此事件,并且将event也一并传入
        options?.onUpdate?.(event);

        // TODO:更新数据排序
        // 获取拖拽前和拖拽后的索引
        const { newIndex, oldIndex } = event;
        // 获取拖拽之前的数据
        let oldValue = list.value[oldIndex];
        // 删除拖拽之前的数据
        list.value.splice(oldIndex, 1);
        // 更新拖拽之前的数据到新的位置
        list.value.splice(newIndex, 0, oldValue);
      },
    });

    // 监听组件销毁
    onUnmounted(() => {
      // 将拖拽实例也销毁
      instance.value?.destroy?.();
    });
  });

  return instance;
}
