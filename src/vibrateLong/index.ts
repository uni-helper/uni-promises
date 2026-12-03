import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 使手机发生较长时间的振动（400ms）
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/vibrate?id=vibratelong
 */
export const vibrateLong: Promisified<typeof uni.vibrateLong> = promisify(
  uni.vibrateLong
);
