import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 关闭当前页面，跳转到应用内的某个页面
 *
 * 文档 https://uniapp.dcloud.net.cn/api/router?id=redirectto
 */
export const redirectTo: Promisified<typeof uni.redirectTo> = promisify(
  uni.redirectTo
);
