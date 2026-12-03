import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 停止搜寻附近的蓝牙外围设备
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=stopbluetoothdevicesdiscovery
 */
export const stopBluetoothDevicesDiscovery: Promisified<
  typeof uni.stopBluetoothDevicesDiscovery
> = promisify(uni.stopBluetoothDevicesDiscovery);
