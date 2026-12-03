import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 调用系统分享
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/share?id=sharewithsystem
 */
export const shareWithSystem: Promisified<typeof uni.shareWithSystem> =
  promisify(uni.shareWithSystem);
