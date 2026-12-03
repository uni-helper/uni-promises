import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 清理本地数据缓存
 *
 * 文档 https://uniapp.dcloud.net.cn/api/storage/storage?id=clearstorage
 */
export const clearStorage: Promisified<typeof uni.clearStorage> = promisify(
  uni.clearStorage
);
