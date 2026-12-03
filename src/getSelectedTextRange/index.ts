import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取输入框的光标位置
 *
 * 文档 https://uniapp.dcloud.net.cn/api/key?id=getselectedtextrange
 */
export const getSelectedTextRange: Promisified<
  typeof uni.getSelectedTextRange
> = promisify(uni.getSelectedTextRange);
