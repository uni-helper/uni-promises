import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 隐藏分享按钮
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/share?id=hidesharemenu
 */
export const hideShareMenu: Promisified<typeof uni.hideShareMenu> = promisify(
  uni.hideShareMenu
);
