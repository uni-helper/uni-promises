import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 显示 TabBar 某一项的右上角的红点
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=showtabbarreddot
 */
export const showTabBarRedDot: Promisified<typeof uni.showTabBarRedDot> =
  promisify(uni.showTabBarRedDot);
