import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 动态设置窗口的背景色
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/bgcolor?id=setbackgroundcolor
 */
export const setBackgroundColor: Promisified<typeof uni.setBackgroundColor> =
  promisify(uni.setBackgroundColor);
