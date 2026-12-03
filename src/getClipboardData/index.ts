import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获得系统剪贴板的内容
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/clipboard?id=getclipboarddata
 */
export const getClipboardData: Promisified<typeof uni.getClipboardData> =
  promisify(uni.getClipboardData);
