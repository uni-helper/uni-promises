import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 设置屏幕亮度
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/brightness?id=setscreenbrightness
 */
export const setScreenBrightness: Promisified<typeof uni.setScreenBrightness> =
  promisify(uni.setScreenBrightness);
