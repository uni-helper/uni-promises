import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取已搜索到的蓝牙设备
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=getbluetoothdevices
 */
export const getBluetoothDevices: Promisified<typeof uni.getBluetoothDevices> =
  promisify(uni.getBluetoothDevices);
