import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取蓝牙设备的信号强度。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=getBLEDeviceRSSI
 */
export const getBLEDeviceRSSI: Promisified<typeof uni.getBLEDeviceRSSI> =
  promisify(uni.getBLEDeviceRSSI);
