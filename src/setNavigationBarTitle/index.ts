import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 动态设置当前页面的标题
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/navigationbar?id=setnavigationbartitle
 */
export const setNavigationBarTitle: Promisified<
  typeof uni.setNavigationBarTitle
> = promisify(uni.setNavigationBarTitle);
