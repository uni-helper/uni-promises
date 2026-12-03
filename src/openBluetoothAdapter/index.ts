import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 初始化蓝牙模块
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/bluetooth?id=openbluetoothadapter
 */
export const openBluetoothAdapter: Promisified<
  typeof uni.openBluetoothAdapter
> = promisify(uni.openBluetoothAdapter);
