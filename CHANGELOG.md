# 改动日志

## 0.6.2 (2026-12-04)

- fix: `connectSocket` 返回的 Promise 挂载 SocketTask 的方法。可以在 `await` 前订阅消息
- docs: 更新注释和文档

## 0.6.1 (2026-12-04)

- feat: 只支持 uni-app x 蒸汽模式（TypeScript）。移除 VDOM 模式和 UTS 的类型支持
- fix: `promisify` 透传其余参数。canvas API 的 `componentInstance` 不再丢失
- test: 新增 `pnpm test`。测试覆盖 Promise 化、task 方法和地图上下文
- perf: 声明 `sideEffects: false`，构建工具可以删除未使用的封装
- build: 移除 `@dcloudio/uni-app-x` 开发依赖、`typecheck:uni-app-x` 脚本和对应的 tsconfig
- ci: 移除 uni-app x 类型检查步骤。CI 和发布流程加入测试
- docs: 按蒸汽模式更新注释和文档

## 0.6.0 (2026-12-03)

- feat: 适配 uni-app x。类型声明同时兼容 `@dcloudio/types` 和 `@dcloudio/uni-app-x`
- feat: 新增 `getRecorderManager`。`getRecordManager` 已废弃
- fix: `connectSocket`、`closeSocket`、`sendSocketMessage` 返回 Promise
- fix: `createMapContext` 只包装平台实际提供的方法。缺失方法不再导致整次调用 reject
- fix: `createMapContext` 的类型不再写死 `UniApp.*`
- ci: 新增 `typecheck:uni-app-x`
- build: 升级 pnpm 12.25.1、biome 2.6.9、ultracite 8.3.2、tsdown 0.23.8；移除 `devEngines`
- docs: 更新注释和文档

## 0.5.3 (2026-11-01)

- chore: 更新代码注释

## 0.5.2 (2026-10-08)

- chore: 更新 logo

## 0.5.1 (2026-10-07)

- fix: 补充导出 `openSetting`、`requestMerchantTransfer`、`requestVirtualPayment`
- fix: 移除模板遗留的 `vue ^3.2.0` peer 依赖
- build: 升级 pnpm 12.9.1、ultracite 7.12.4、biome 2.5.15、@types/node 26.6.4，移除用不到的 vue 开发依赖
- ci: `pnpm/setup` 从 v2 升到 v3
- build: biome 配置跳过 SVG
- docs: README 新增 banner 和 logo，更新 badge，补充许可证，移除 yarn PnP 与 pnpm hoist 提示
- docs: 新增 AGENTS.md

## 0.5.0 (2026-09-10)

- build: 升级工具链到 `@biomejs/biome` 2.5、`ultracite` 7.11、`tsdown` 0.23、`bumpp` 12、`@dcloudio/types` 3.4.32，开发环境改用 Node 26
- build: 移除 `lefthook`、`is-ci` 和 `prepare` 脚本，不再安装 Git hooks；新增 `check` 脚本，`type-check` 改名 `typecheck`
- ci: 新增 `ci.yml`，在 ubuntu、macos、windows 上分别用 Node 22、24、26 跑构建、检查、类型检查；发布流程改用 `pnpm/setup@v2`
- fix: `MapContext` 的接口方法改为属性写法，满足 `useConsistentMethodSignatures`
- docs: README 补上用法小节，CONTRIBUTING 按当前工具链重写

## 0.4.0 (2026-06-26)

- feat: 新增 API

## 0.3.0 / 0.3.1 / 0.3.2 / 0.3.3 (2026-05-09)

- feat: 增加 API
- build: 切换到 `tsdown`

## 0.2.1 (2023-10-17)

- fix: 修复类型推导问题

## 0.2.0 (2023-06-21)

- feat!: 要求 `typescript` 为 `^4.8.0 || ^5.0.0`
- fix: 修复类型错误和赋值错误

## 0.1.5 (2023-02-16)

- build: 切换到 `unbuild`

## 0.1.4 (2023-01-04)

- fix: 修复导入
- build: 切换到 `rollup`

## 0.1.3 (2022-12-28)

- fix: 修复导出

## 0.1.2 (2022-12-26)

- fix: 修复类型

## 0.1.1 (2022-12-23)

- fix: 修复构建

## 0.1.0 (2022-12-23)

- 初次正式发布
