/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-03 15:24:57
 * @LastEditTime: 2025-11-03 15:25:11
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion:
 */
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}
