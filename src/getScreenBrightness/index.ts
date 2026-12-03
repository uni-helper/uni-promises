import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取屏幕亮度
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/brightness?id=getscreenbrightness
 */
export const getScreenBrightness: Promisified<typeof uni.getScreenBrightness> =
  promisify(uni.getScreenBrightness);
