import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 隐藏导航条加载动画
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/navigationbar?id=hidenavigationbarloading
 */
export const hideNavigationBarLoading: Promisified<
  typeof uni.hideNavigationBarLoading
> = promisify(uni.hideNavigationBarLoading);
