import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 创建本地通知栏消息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/push.html#createpushmessage
 */
export const createPushMessage: Promisified<typeof uni.createPushMessage> =
  promisify(uni.createPushMessage);
