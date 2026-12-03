import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 开始监听陀螺仪数据
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/gyroscope.html#startgyroscope
 */
export const startGyroscope: Promisified<typeof uni.startGyroscope> = promisify(
  uni.startGyroscope
);
