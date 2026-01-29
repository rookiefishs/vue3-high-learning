/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-31 09:57:16
 * @LastEditTime: 2025-10-31 14:20:02
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: defer方法实现
 */
// 实现一个useDefer函数
const useDefer = (): Function => {
  // 定义当前帧
  const count = ref(0);
  // TODO:更新帧的方法
  function update() {
    // 自动将当前帧+1
    count.value++;
    // 记录当前帧之后,等待下一帧开始,重复调用本函数
    requestAnimationFrame(update);
  }
  // 开始更新帧
  update();

  // TODO:返回一个函数,用于判断传入的帧是否小于等于当前帧,如果满足条件,则返回true,反之则返回false
  return (target: number): boolean => count.value >= target;
};

export default useDefer;
