import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 关闭 WebSocket 连接
 *
 * 文档 https://uniapp.dcloud.net.cn/api/request/websocket?id=closesocket
 */
export const closeSocket: Promisified<typeof uni.closeSocket> = promisify(
  uni.closeSocket
);
