import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 预登录
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/login?id=prelogin
 */
export const preLogin: Promisified<typeof uni.preLogin> = promisify(
  uni.preLogin
);
