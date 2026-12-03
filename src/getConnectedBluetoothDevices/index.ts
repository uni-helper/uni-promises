import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 根据 uuid 获取处于已连接的设备
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=getconnectedbluetoothdevices
 */
export const getConnectedBluetoothDevices: Promisified<
  typeof uni.getConnectedBluetoothDevices
> = promisify(uni.getConnectedBluetoothDevices);
