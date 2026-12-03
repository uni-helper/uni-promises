import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 设置导航条颜色
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/navigationbar?id=setnavigationbarcolor
 */
export const setNavigationBarColor: Promisified<
  typeof uni.setNavigationBarColor
> = promisify(uni.setNavigationBarColor);
