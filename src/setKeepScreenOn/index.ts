import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 设置是否保持常亮状态
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/brightness?id=setkeepscreenon
 */
export const setKeepScreenOn: Promisified<typeof uni.setKeepScreenOn> =
  promisify(uni.setKeepScreenOn);
