import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 保留当前页面，跳转到应用内的某个页面
 *
 * 文档 https://uniapp.dcloud.net.cn/api/router?id=navigateto
 */
export const navigateTo: Promisified<typeof uni.navigateTo> = promisify(
  uni.navigateTo
);
