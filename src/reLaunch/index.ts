import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 关闭所有页面，打开到应用内的某个页面
 *
 * 文档 https://uniapp.dcloud.net.cn/api/router?id=relaunch
 */
export const reLaunch: Promisified<typeof uni.reLaunch> = promisify(
  uni.reLaunch
);
