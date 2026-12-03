import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 隐藏 TabBar 某一项的右上角的红点
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=hidetabbarreddot
 */
export const hideTabBarRedDot: Promisified<typeof uni.hideTabBarRedDot> =
  promisify(uni.hideTabBarRedDot);
