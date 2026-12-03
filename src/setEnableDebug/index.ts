import type { Promisified } from "../utils";
import { promisify } from "../utils";
/**
 * 设置是否打开调试开关
 *
 * 此开关对正式版也能生效
 *
 * 文档 https://uniapp.dcloud.net.cn/api/other/set-enable-debug?id=setenabledebug
 */
export const setEnableDebug: Promisified<typeof uni.setEnableDebug> = promisify(
  uni.setEnableDebug
);
