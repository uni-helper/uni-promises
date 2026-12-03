import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 提前向用户发起授权请求
 *
 * 文档 https://uniapp.dcloud.net.cn/api/other/authorize?id=authorize
 */
export const authorize: Promisified<typeof uni.authorize> = promisify(
  uni.authorize
);
