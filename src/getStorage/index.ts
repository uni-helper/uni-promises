import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 从本地缓存中异步获取指定 key 对应的内容
 *
 * 文档 https://uniapp.dcloud.net.cn/api/storage/storage?id=getstorage
 */
export const getStorage: Promisified<typeof uni.getStorage> = promisify(
  uni.getStorage
);
