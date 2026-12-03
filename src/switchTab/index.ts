import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 跳转到 TabBar 页面，并关闭其它所有非 TabBar 页面
 *
 * 文档 https://uniapp.dcloud.net.cn/api/router?id=switchtab
 */
export const switchTab: Promisified<typeof uni.switchTab> = promisify(
  uni.switchTab
);
