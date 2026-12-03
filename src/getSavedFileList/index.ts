import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取本地已保存的文件列表
 *
 * 文档 https://uniapp.dcloud.net.cn/api/file/file?id=getsavedfilelist
 */
export const getSavedFileList: Promisified<typeof uni.getSavedFileList> =
  promisify(uni.getSavedFileList);
