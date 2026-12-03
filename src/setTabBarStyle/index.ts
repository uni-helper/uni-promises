import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 动态设置 TabBar 的整体样式
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=settabbarstyle
 */
export const setTabBarStyle: Promisified<typeof uni.setTabBarStyle> = promisify(
  uni.setTabBarStyle
);
