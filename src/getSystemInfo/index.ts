import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 异步获取系统信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/info?id=getsysteminfo
 */
export const getSystemInfo: Promisified<typeof uni.getSystemInfo> = promisify(
  uni.getSystemInfo
);
