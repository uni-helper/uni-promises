import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 显示 tabBar
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/tabbar?id=showtabbar
 */
export const showTabBar: Promisified<typeof uni.showTabBar> = promisify(
  uni.showTabBar
);
