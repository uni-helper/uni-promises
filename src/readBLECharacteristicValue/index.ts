import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 读取低功耗蓝牙设备指定特征值的二进制数据值
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=readblecharacteristicvalue
 */
export const readBLECharacteristicValue: Promisified<
  typeof uni.readBLECharacteristicValue
> = promisify(uni.readBLECharacteristicValue);
