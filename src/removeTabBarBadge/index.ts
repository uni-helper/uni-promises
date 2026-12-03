import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 移除 TabBar 某一项右上角的文本
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=removetabbarbadge
 */
export const removeTabBarBadge: Promisified<typeof uni.removeTabBarBadge> =
  promisify(uni.removeTabBarBadge);
