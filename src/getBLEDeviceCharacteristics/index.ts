import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取蓝牙设备指定服务中所有特征值
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=getbledevicecharacteristics
 */
export const getBLEDeviceCharacteristics: Promisified<
  typeof uni.getBLEDeviceCharacteristics
> = promisify(uni.getBLEDeviceCharacteristics);
