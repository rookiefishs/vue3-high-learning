/*
 * @Author: wangZhiyu <w3209605851@163.com>
 * @Date: 2024-06-06 22:12:14
 * @LastEditTime: 2025-11-03 16:25:09
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 创建全局ref变量
 */
// 导入Vue API
import { ref } from 'vue';

// 创建响应式变量并导出
export let count = ref<number>(1);
