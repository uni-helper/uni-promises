import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 隐藏返回首页按钮
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/navigationbar?id=hidehomebutton
 */
export const hideHomeButton: Promisified<typeof uni.hideHomeButton> = promisify(
  uni.hideHomeButton
);
