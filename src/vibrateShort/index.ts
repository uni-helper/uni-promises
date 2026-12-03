import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 使手机发生较短时间的振动（15ms）
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/vibrate?id=vibrateshort
 */
export const vibrateShort: Promisified<typeof uni.vibrateShort> = promisify(
  uni.vibrateShort
);
