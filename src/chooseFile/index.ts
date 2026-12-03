import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 从本地选择文件
 *
 * 仅支持H5
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/file?id=chooseFile
 */
export const chooseFile: Promisified<typeof uni.chooseFile> = promisify(
  uni.chooseFile
);
