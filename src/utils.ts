import type {
  ConnectSocketPromise,
  DownloadFilePromise,
  RequestPromise,
  UploadFilePromise,
} from "./types";

// complete 回调的占位符。
// request、uploadFile 和 downloadFile 要重写 success 和 fail。
// 这里给 complete 一个空函数，避免把 undefined 传给原生 API。
// biome-ignore lint/suspicious/noEmptyBlockStatements: Work as expected.
export function noop() {}

// 公开的 Promise 化签名统一写成 `Promisified<typeof uni.xxx>`。
// 不要把 `UniApp.*` 的具体类型名写死，否则声明会绑定当前类型包版本。
// 从 `uni` 的方法签名推导后，dist 的 d.ts 只包含相对 `uni` 的表达式。
// biome-ignore lint/suspicious/noExplicitAny: Work as expected.
export type Promisified<F extends (...args: any) => void> = (
  ...args: Parameters<F>
) => Promise<
  Parameters<NonNullable<NonNullable<Parameters<F>[0]>["success"]>>[0]
>;

// 把回调式 uni API 包装成 Promise。
// 它保留调用方传入的 success 和 fail 回调，并用 resolve 和 reject 衔接 Promise。
// 它把第一个参数换成带回调的 options，其余参数原样传给原生 API。
// Promise 的值从 success 回调的入参推导，所以每个 API 不用手写返回类型。
// biome-ignore lint/suspicious/noExplicitAny: Work as expected.
export function promisify<F extends (...args: any) => void>(callback: F) {
  return (...args: Parameters<F>) => {
    type Options = Parameters<F>[0];
    const options = args[0] as Options;
    return new Promise<
      Parameters<NonNullable<NonNullable<Options>["success"]>>[0]
    >((resolve, reject) => {
      // TypeScript 不能在替换首项后展开泛型参数元组。
      (callback as unknown as (options: unknown, ...rest: unknown[]) => void)(
        {
          ...options,
          // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
          fail: (error: any) => {
            options?.fail?.(error);
            reject(error);
          },
          // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
          success: (result: any) => {
            options?.success?.(result);
            resolve(result);
          },
        },
        ...args.slice(1)
      );
    });
  };
}

// 把 task 的方法挂到 Promise 上。
// 只挂 task 实际提供的方法。不同 task 的同名方法签名不同。
function mountMethods(task: object, target: object, names: readonly string[]) {
  const source = task as Record<string, unknown>;
  const promise = target as Record<string, unknown>;
  for (const name of names) {
    const method = source[name];
    if (typeof method === "function") {
      promise[name] = method.bind(task);
    }
  }
}

// 把 task 的事件监听和 abort 挂到返回的 Promise 上。
// 这样调用方在 await 之外也能订阅进度和响应头，也能取消任务。
// 用法与原生 uni.request、uploadFile、downloadFile 返回 task 时一致。
export function mountTaskMethodToPromise<T = { errMsg: string }>(
  task?: object,
  promise?: RequestPromise<T> | DownloadFilePromise<T> | UploadFilePromise<T>
) {
  if (!(task && promise)) {
    return;
  }
  mountMethods(task, promise, [
    "onHeadersReceived",
    "offHeadersReceived",
    "onChunkReceived",
    "offChunkReceived",
    "onProgressUpdate",
    "offProgressUpdate",
  ]);
  promise.abort = () => {
    if (task && "abort" in task && typeof task.abort === "function") {
      task.abort();
    }
    return promise;
  };
}

// 把 SocketTask 的方法挂到 connectSocket 返回的 Promise 上。
// 这样调用方在 await 前就能订阅消息和发送数据。
export function mountSocketTaskToPromise<T = { errMsg: string }>(
  task?: object,
  promise?: ConnectSocketPromise<T>
) {
  if (!(task && promise)) {
    return;
  }
  mountMethods(task, promise, [
    "send",
    "close",
    "onOpen",
    "onClose",
    "onError",
    "onMessage",
  ]);
}
