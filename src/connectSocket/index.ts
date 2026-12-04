import type { ConnectSocketPromise } from "../types";
import { mountSocketTaskToPromise } from "../utils";

type ConnectSocketOptions = Parameters<typeof uni.connectSocket>[0];

/**
 * 创建一个 WebSocket 连接
 *
 * 返回的 Promise 上挂载原生 SocketTask 的方法。可以在 `await` 前订阅消息和发送数据。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/request/websocket?id=connectsocket
 */
export function connectSocket(
  options: ConnectSocketOptions
): ConnectSocketPromise {
  const { fail, success } = options;
  let task: object | undefined;
  const promise = new Promise<{ errMsg: string }>((resolve, reject) => {
    task = uni.connectSocket({
      ...options,
      fail: (error) => {
        fail?.(error);
        reject(error);
      },
      success: (result) => {
        success?.(result);
        resolve(result);
      },
    });
  }) as ConnectSocketPromise;
  mountSocketTaskToPromise(task, promise);
  return promise;
}
