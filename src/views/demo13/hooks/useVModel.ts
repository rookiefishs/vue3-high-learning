/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-11-05 14:09:10
 * @LastEditTime: 2025-11-05 14:56:51
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: 自定义的useVModel
 */
/**
 * TODO:自定义的useVModel方法,使用computed拦截v-model,以维护单向数据流,并实现v-model绑定的数据自动更新回父组件中
 * @param props 包含需要v-model更新数据的对象
 * @param modelKey 需要更新v-model的变量名(也是props中的指定key)
 * @param emit 抛出事件
 * @returns 响应式对象,可随意修改数据
 */
export default function useVModel(props: Readonly<{ [key: string]: any }>, modelKey: string, emit: (event: string, ...args: any[]) => void) {
  // TODO:创建一个computed计算属性(当此计算属性被修改时可以被内部的get和set获取,从而可以抛出数据到父组件中)
  const model = computed({
    // TODO:使用get监听计算属性被获取是返回的数据
    get() {
      // TODO:判断传入的绑定目标v-model是一个对象还是一个基本数据类型
      if (props[modelKey] instanceof Object) {
        // TODO:如果绑定v-model的数据是一个对象,则不能直接返回目标数据,因为这里的计算属性需要深度响应式,如果是一个对象,可能有的地方只是使用了这个对象的某个属性,所以需要额外使用proxy对整个对象进行代理,防止只使用或修改某个属性时也可以做到及时的更新v-model绑定的数据
        const proxy = new Proxy(props[modelKey], {
          // TODO:监听获取v-model绑定的对象的某个属性
          get(target, key) {
            // TODO:使用Reflect获取指定属性并返回
            return Reflect.get(target, key);
          },
          // TODO:监听设置v-model绑定的对象的某个属性
          set(target, key, value) {
            // TODO:更新v-model数据
            emit(`update:${modelKey}`, { ...target, [key]: value });
            return true;
          },
        });
        // TODO:返回处理后的代理对象
        return proxy;
      }

      // TODO:非对象类型,直接返回目标数据
      return props[modelKey];
    },
    // TODO:修改v-model绑定的数据时更新父组件的v-model数据
    set(value) {
      emit(`update:${modelKey}`, value);
    },
  });

  return model;
}

// 无注释版本
/* 
export default function useVModel(props: Readonly<{ [key: string]: any }>, modelKey: string, emit: (event: string, ...args: any[]) => void) {
  const model = computed({
    get() {
      if (props[modelKey] instanceof Object) {
        const proxy = new Proxy(props[modelKey], {
          get(target, key) {
            return Reflect.get(target, key);
          },
          set(target, key, value) {
            emit(`update:${modelKey}`, { ...target, [key]: value });
            return true;
          },
        });
        return proxy;
      } 
      
      return props[modelKey];
    },
    set(value) {
      emit(`update:${modelKey}`, value);
    },
  });

  return model;
}
*/
