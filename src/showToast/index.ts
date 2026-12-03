import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 显示消息提示框
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/prompt?id=showtoast
 */
export const showToast: Promisified<typeof uni.showToast> = promisify(
  uni.showToast
);
