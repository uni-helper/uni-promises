import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 设置系统剪贴板的内容
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/clipboard?id=setclipboarddata
 */
export const setClipboardData: Promisified<typeof uni.setClipboardData> =
  promisify(uni.setClipboardData);
