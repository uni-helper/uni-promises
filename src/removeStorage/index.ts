import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 从本地缓存中异步移除指定 key
 *
 * 文档 https://uniapp.dcloud.net.cn/api/storage/storage?id=removestorage
 */
export const removeStorage: Promisified<typeof uni.removeStorage> = promisify(
  uni.removeStorage
);
