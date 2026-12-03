import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 开始监听加速度数据
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/accelerometer.html#startaccelerometer
 */
export const startAccelerometer: Promisified<typeof uni.startAccelerometer> =
  promisify(uni.startAccelerometer);
