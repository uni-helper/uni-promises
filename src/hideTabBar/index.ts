import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 隐藏 TabBar
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=hidetabbar
 */
export const hideTabBar: Promisified<typeof uni.hideTabBar> = promisify(
  uni.hideTabBar
);
