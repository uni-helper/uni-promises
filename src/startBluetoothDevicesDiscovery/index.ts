import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 开始搜索附近的蓝牙设备
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=startbluetoothdevicesdiscovery
 */
export const startBluetoothDevicesDiscovery: Promisified<
  typeof uni.startBluetoothDevicesDiscovery
> = promisify(uni.startBluetoothDevicesDiscovery);
