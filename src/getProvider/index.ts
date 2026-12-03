import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取服务供应商
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/provider?id=getprovider
 */
export const getProvider: Promisified<typeof uni.getProvider> = promisify(
  uni.getProvider
);
