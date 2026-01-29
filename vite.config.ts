/*
 * @Author: WangZhiYu <w19165802736@163.com>
 * @Date: 2025-10-28 10:32:53
 * @LastEditTime: 2025-11-04 10:03:03
 * @LastEditors: WangZhiYu <w19165802736@163.com>
 * @Descripttion: Vite配置
 */
import { defineConfig, loadEnv, type ConfigEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

// 自动导入第三方插件
import AutoImport from 'unplugin-auto-import/vite';

export default defineConfig((config: ConfigEnv) => {
  // 获取环境配置
  const { VITE_APP_BASE_API, VITE_APP_API_ADDRESS } = loadEnv(config.mode, process.cwd());

  // 创建代理相关配置
  const server: any = {
    port: 4567, // 端口号
    host: true, // 主机名配置
    open: false, // 不自动打开浏览器
    force: true, // 强制覆盖某些限制或警告
    hmr: true, // 热更新
    proxy: {},
  };

  // 设置代理
  server.proxy[VITE_APP_BASE_API] = {
    target: VITE_APP_API_ADDRESS, // 代理地址
    changeOrigin: true, // 是否改变原始主机头为目标URL
    rewrite: (p: any) => p.replace(new RegExp('^\\' + VITE_APP_BASE_API), ''), // 重写路径
  };

  return {
    base: './',
    // 第三方插件
    plugins: [
      vue(),
      AutoImport({
        // 设置自动导入的模块
        imports: ['vue', 'vue-router'],

        // 自定义自动导入的配置文件,默认是根目录下
        dts: 'src/utils/auto-imports.d.ts',
      }),
    ],
    // 设置路径别名
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './'),
        '@': path.resolve(__dirname, 'src'),
      },
      extensions: ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    },
    // 打包配置
    build: {
      sourcemap: true,
      terserOptions: {
        keep_classnames: true, // 保留类名
        keep_fnames: true, // 保留函数名
      },
      target: 'esnext',
      rollupOptions: {
        output: {
          // 图片以及其他静态资源的输出目录
          assetFileNames: 'assets/[name].[ext]',
        },
      },
    } as any,
    // 强制重新执行依赖预编译过程
    optimizeDeps: { force: false },
    // 服务配置
    server,
  };
});
