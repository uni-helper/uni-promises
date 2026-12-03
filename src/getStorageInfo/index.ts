import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 异步获取当前 storage 的相关信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/storage/storage?id=getstorageinfo
 */
export const getStorageInfo: Promisified<typeof uni.getStorageInfo> = promisify(
  uni.getStorageInfo
);
