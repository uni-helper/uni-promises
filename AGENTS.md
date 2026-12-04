# uni-promises

`@uni-helper/uni-promises` 把 uni-app 的回调式 API 封装成 Promise,发布为单一 npm 包。仓库没有子包:`pnpm-workspace.yaml` 没有 `packages:` 字段,只承载 pnpm 的 `configDependencies`。

## Project

- 语言:TypeScript(`strict: true`),`tsconfig.json` 继承 `@tsconfig/node26`,类型检查按 ESNext,`types` 只开 `@dcloudio/types` 和 `node`,模块解析 `Bundler`。类型声明面向 uni-app 和 uni-app x 蒸汽模式(TypeScript),两者共用 `@dcloudio/types`。
- 构建:tsdown 输出 ESM + CJS + dts 到 `dist/`,运行时代码转译到 `es2017`;`uni.*` 是运行时全局(由用户项目里的 uni-app 编译插件处理),不在打包范围。`files: ["dist"]`,`exports` 只有 `.`。
- Node:开发用 `26`(`.node-version`);发布包 `engines.node` 是 `>=14.18`。两者用途不同,别混改。
- 包管理器:pnpm `12.25.1`(`packageManager` 固定),经 Corepack 启用,不要用 npm/yarn 装依赖。
- 依赖:唯一 dependencies 是 `@dcloudio/types`(uni-app 与 uni-app x 蒸汽模式的类型来源)。不支持 uni-app x VDOM 模式的 UTS,不要再加 `@dcloudio/uni-app-x`。peerDependencies 只有 `typescript`(optional)。src 和 dist 的运行时、类型都不引用 vue,对 Vue 2 和 Vue 3 项目都可用,不要加回 vue peer。
- 测试用 Node 内置的 `node:test`,测试文件在 `test/`,对象是构建产物 `dist/`。无 Git hooks、无 `prepare` 脚本;质量闸门是 build + check + typecheck + test,CI(`.github/workflows/ci.yml`)在 ubuntu/macos/windows × Node 22/24/26 矩阵上跑这四条。

## Commands

```bash
pnpm build        # tsdown 构建到 dist/(ESM + CJS + dts)
pnpm check        # ultracite(底层 Biome)lint + 格式,只报不改
pnpm fix          # 同上并自动修复,只应用 safe 修复,unsafe 问题会报错退出
pnpm typecheck    # tsc --noEmit
pnpm test         # 先构建,再用 node:test 测试 dist
pnpm release      # bumpp 交互式选版本打 tag;推 tag 触发 release.yml(生成 GitHub Release 并发布 npm)
```

- 监听构建用 `pnpm build --watch`;写成 `pnpm build -- --watch` 会把 `--` 原样传给 tsdown,变成单次构建后退出。
- 没有 hooks,提交前自己跑 `pnpm build && pnpm check && pnpm typecheck && pnpm test`,和 CI 四步一致。

## Architecture

| 路径                     | 职责                                                                                                                                                                                                                      |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/index.ts`           | 桶文件,按字母序 `export * from` 全部 API 目录,外加 `./types` 和 `./utils`                                                                                                                                                 |
| `src/utils.ts`           | `promisify`(回调→Promise 泛型包装)、`Promisified`(公开签名用的 Promise 化类型)、`mountTaskMethodToPromise`(task 的事件方法挂到 Promise)、`mountSocketTaskToPromise`(SocketTask 的方法挂到 Promise)、`noop`(complete 占位) |
| `src/types.ts`           | task 类 Promise 类型:`TaskPromise`、`RequestPromise`、`UploadFilePromise`、`DownloadFilePromise`、`ConnectSocketPromise`                                                                                                  |
| `src/<apiName>/index.ts` | 每个 uni API 一个目录,多数是 `promisify(uni.<apiName>)` 一行封装                                                                                                                                                          |
| `test/index.test.mjs`    | 用 `node:test` 测试 `dist/` 的 Promise 化、task 方法和地图上下文                                                                                                                                                          |

大多数回调式 API 一行搞定;有四种例外,新增同类 API 时照抄现有实现:

- **task 类**(`src/request`、`src/uploadFile`、`src/downloadFile`):原生返回带 `onProgressUpdate` / `onHeadersReceived` / `onChunkReceived` / `abort` 的 task,单纯 promisify 会丢。手写 `new Promise`,重写 `success` / `fail` 时保留调用方传入的回调,`complete` 用 `noop` 兜底,再 `mountTaskMethodToPromise` 把 task 方法绑到 Promise 上;返回类型用 `src/types.ts` 里对应的 Promise 类型。
- **socket 类**(`src/connectSocket`):原生返回 SocketTask。手写 `new Promise`,保留 `success` / `fail` 回调,再用 `mountSocketTaskToPromise` 挂载 `send`、`close`、`onOpen`、`onClose`、`onError`、`onMessage`。调用方在 `await` 前就能订阅消息。
- **上下文类**(`src/createMapContext`):`uni.createMapContext` 是同步调用,这里用 `new Promise` 包一层;遍历 `MAP_CONTEXT_METHODS`,只 `promisify(x.bind(context))` 平台实际提供的方法——不 bind 会丢 `this`,平台未提供或类型包未声明的方法保持原样。公开类型用映射类型把回调式方法改成返回 Promise 的属性。
- **`src/getApp`**:同步全局函数,拿不到 App 实例会直接抛错;内部改名 `_getApp` 避免遮蔽全局,原样透传 `{ allowDefault: true }` 这类 options,`try/catch` 把错误转成 reject。

`@dcloudio/types` 的类型名可能随版本变化。所以公开签名不写 `UniApp.*` / `UniNamespace.*` 的具体类型名:

- `promisify` 包装一律标注 `Promisified<typeof uni.<api>>`;直接返回 `uni.*` 的封装标注 `ReturnType<typeof uni.<api>>`;请求参数、task 从 `Parameters<typeof uni.*>` 推导。这样 dist 的 d.ts 只包含相对 `uni` 的表达式,不绑定类型包的版本。
- 改动封装后跑 `pnpm build` 和 `pnpm typecheck`。

不变量:一个 API 必须三处同步——`src/<apiName>/` 目录、`src/index.ts` 按字母序追加 `export * from`、`README.md` API 列表按字母序补链接。dist 由 `src/index.ts` 生成,漏掉 export 的 API 包里根本不存在,README 列了它会直接误导用户。

官方索引表里有一部分没封装,不是漏项。一类是本来就不走 `success` 回调的:同步方法、`on*` / `off*` 事件监听、`createAnimation`、`getUniverifyManager`、`rpx2px`。另一类是 `@dcloudio/types@3.4.32` 里签名只有 `(): void` 的 `hideToast`、`hideLoading`、`stopPullDownRefresh`、`hideKeyboard`、`closeAuthView`,它们没有 options 对象,`promisify` 推不出返回类型。核对流程见 `.agents/skills/bump-apis`。

## Conventions

- Biome 经 ultracite 生效(`biome.jsonc` 继承 `ultracite/biome/core`):缩进 2 空格、行尾 LF;全局变量 `uni`、`getApp` 已在 `biome.jsonc` 声明,源码里直接用。
- 接口方法一律属性写法(`foo: (x) => R`,不用方法简写),这是 `useConsistentMethodSignatures` 的要求,在 `strictFunctionTypes` 下检查更严。
- 已有的 `biome-ignore`(多为 `noExplicitAny`)和 `@ts-expect-error`(官方 `uni.*` 类型缺失)是有意保留的,根因没消除别删。
- 注释、JSDoc、提交信息用中文;每个 API 封装文件头有 JSDoc:一句话描述 + 官方文档链接,链接用 `https://`(官方对 `http://` 做 301)。
- API 改名时,新增正确的导出,并在旧导出的 JSDoc 标 `@deprecated`。不要直接删除旧导出。
- 提交遵循 Conventional Commits,GitHub Release 由 changelogithub 从提交生成;`CHANGELOG.md` 由维护者发布前手动补,提交新 API 时不用改。
