import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 关闭当前页面，返回上一页面或多级页面
 *
 * 文档 https://uniapp.dcloud.net.cn/api/router?id=navigateback
 */
export const navigateBack: Promisified<typeof uni.navigateBack> = promisify(
  uni.navigateBack
);
