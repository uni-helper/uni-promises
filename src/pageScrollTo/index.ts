import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 将页面滚动到目标位置
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/scroll?id=pagescrollto
 */
export const pageScrollTo: Promisified<typeof uni.pageScrollTo> = promisify(
  uni.pageScrollTo
);
