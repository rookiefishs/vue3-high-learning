/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-03 13:56:49
 * @LastEditTime: 2025-11-03 14:23:32
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 自定义ref和effect函数,方便理解响应式原理
 */
// TODO:自定义RefImpl类,此类主要是将一个数据变成响应式的,监听数据的get和set方法,并进行处理
class RefImpl {
  // TODO:自定义_value属性,此属性中存放的就是原始数据
  _value: any;

  // TODO:定义subs属性,用于存放所有的使用了当前创建出的ref数据的effect回调函数,这里使用set类型时为了防止重复保存相同的依赖
  subs = new Set<Function>();

  // 创建RefImpl时触发,获取需要变为响应式的数据
  constructor(value: any) {
    // TODO:将目标数据绑定到_value属性中
    this._value = value;
  }

  // TODO:监听所有的访问value属性(这里就是用于在effect方法中使用了某个响应式数据,可以收集当前响应式数据的所有依赖)
  get value() {
    // TODO:判断是否存在相关的依赖
    if (activeSub) {
      console.log(activeSub, 'activeSub');
      // TODO:如果存在,则建立ref和activeSub的关联关系
      this.subs.add(activeSub);
    }

    // TODO:返回当前的响应式数据出去
    return this._value;
  }

  // TODO:监听所有的给响应式数据设置值(这里用于每次更新响应式数据时,都去调用之前收集的所有依赖,以实现响应式效果)
  set value(newValue) {
    // TODO:当前的响应式数据保存为新的数据
    this._value = newValue;
    // TODO:循环调用之前保存的所有依赖,就实现响应式效果了(每次数据改变,相关的依赖函数都会被重新执行)
    this.subs.forEach(fn => fn());
  }
}

/**
 * 自定义ref函数
 * @param value 需要响应式的数据
 * @returns 响应式之后的数据
 */
export function ref1(value: any) {
  // TODO:返回new RefImpl的实例化对象(即当前传入ref的数据被包装成响应式数据之后的数据)
  return new RefImpl(value);
}

// TODO:创建activeSub属性,用于存储effect的参数,方便在RefImpl中可以获取到当前响应式数据被访问时的相关依赖函数(即可以让响应式数据知道,哪个函数使用了此响应式数据,方便响应式数据被修改后,后续方便重新调用这个函数)
let activeSub: Function | undefined;

/**
 * 自定义effect函数
 * @param fn 需要监听内部的响应式数据的回调函数
 */
export function effect1(fn: Function) {
  // TODO:保存fn函数到activeSub中,避免作用域限制,响应式数据无法收集相关依赖
  activeSub = fn;

  // TODO:执行fn函数,此时如果fn函数内部使用了某个响应式数据,就会触发此响应式数据的get value函数,此时get value函数就可以通过刚才保存的activeSub数据收集到对应的依赖,就可以知道哪个函数使用了当前的响应式数据
  fn();

  // TODO:每次fn函数执行完毕后,自动清空,避免响应式数据收集的依赖错误以及重复收集相同的依赖
  activeSub = undefined;
}
