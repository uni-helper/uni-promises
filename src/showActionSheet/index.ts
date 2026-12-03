import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 显示操作菜单
 *
 * 文档 https://uniapp.dcloud.net.cn/api/ui/prompt?id=showactionsheet
 */
export const showActionSheet: Promisified<typeof uni.showActionSheet> =
  promisify(uni.showActionSheet);
