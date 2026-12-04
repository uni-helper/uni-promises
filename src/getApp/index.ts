// `getApp` 是全局函数。这里换一个导出名，避免遮蔽模块作用域里的同名函数。
// 拿不到 App 实例时，`getApp()` 会直接报错。这里用 Promise 包一层，把错误转成 reject。

// getApp 接受 `{ allowDefault: true }`。从参数元组取第 0 项，得到 options 类型。
type GetAppOptions = Parameters<typeof getApp>[0];
type AppInstance = ReturnType<typeof getApp>;

/**
 * 获取当前应用实例。
 *
 * 传入 `{ allowDefault: true }` 时，`App` 还没定义也会返回默认实现。这个选项一般用于独立分包。
 *
 * 文档 https://uniapp.dcloud.net.cn/collocation/App.html
 */
const _getApp: (options?: GetAppOptions) => Promise<AppInstance> = (options) =>
  new Promise<AppInstance>((resolve, reject) => {
    try {
      // 统一按带 options 的形式调用。
      resolve((getApp as (options?: GetAppOptions) => AppInstance)(options));
    } catch (error) {
      reject(error);
    }
  });

export { _getApp as getApp };
