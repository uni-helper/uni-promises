import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 动态加载网络字体
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/font?id=loadfontface
 */
export const loadFontFace: Promisified<typeof uni.loadFontFace> = promisify(
  uni.loadFontFace
);
