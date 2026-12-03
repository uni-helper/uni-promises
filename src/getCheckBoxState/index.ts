import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取一键登录条款勾选框状态
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/login?id=getCheckBoxState
 */
export const getCheckBoxState: Promisified<typeof uni.getCheckBoxState> =
  promisify(uni.getCheckBoxState);
