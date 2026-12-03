import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取文件信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/file/file.html#getfileinfo
 */
export const getFileInfo: Promisified<typeof uni.getFileInfo> = promisify(
  uni.getFileInfo
);
