import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 开始下拉刷新
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/pulldown?id=startpulldownrefresh
 */
export const startPullDownRefresh: Promisified<
  typeof uni.startPullDownRefresh
> = promisify(uni.startPullDownRefresh);
