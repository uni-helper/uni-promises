import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取网络类型
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/network?id=getnetworktype
 */
export const getNetworkType: Promisified<typeof uni.getNetworkType> = promisify(
  uni.getNetworkType
);
