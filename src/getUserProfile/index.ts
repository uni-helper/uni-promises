import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取用户信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/login?id=getUserProfile
 */
export const getUserProfile: Promisified<typeof uni.getUserProfile> = promisify(
  uni.getUserProfile
);
