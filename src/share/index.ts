import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 分享
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/share?id=share
 */
export const share: Promisified<typeof uni.share> = promisify(uni.share);
