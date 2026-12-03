import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 显示 loading 提示框
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/prompt?id=showloading
 */
export const showLoading: Promisified<typeof uni.showLoading> = promisify(
  uni.showLoading
);
