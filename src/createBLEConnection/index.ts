import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 连接低功耗蓝牙设备
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=createbleconnection
 */
export const createBLEConnection: Promisified<typeof uni.createBLEConnection> =
  promisify(uni.createBLEConnection);
