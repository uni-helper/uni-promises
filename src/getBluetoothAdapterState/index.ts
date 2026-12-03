import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取本机蓝牙适配器状态
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=getbluetoothadapterstate
 */
export const getBluetoothAdapterState: Promisified<
  typeof uni.getBluetoothAdapterState
> = promisify(uni.getBluetoothAdapterState);
