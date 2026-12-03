import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 在当前页面显示导航条加载动画
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/navigationbar?id=shownavigationbarloading
 */
export const showNavigationBarLoading: Promisified<
  typeof uni.showNavigationBarLoading
> = promisify(uni.showNavigationBarLoading);
