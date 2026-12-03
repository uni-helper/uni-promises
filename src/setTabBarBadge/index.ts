import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 为 TabBar 某一项的右上角添加文本
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=settabbarbadge
 */
export const setTabBarBadge: Promisified<typeof uni.setTabBarBadge> = promisify(
  uni.setTabBarBadge
);
