import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 启用低功耗蓝牙设备特征值变化时的notify功能，订阅特征值
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=notifyblecharacteristicvaluechange
 */
export const notifyBLECharacteristicValueChange: Promisified<
  typeof uni.notifyBLECharacteristicValueChange
> = promisify(uni.notifyBLECharacteristicValueChange);
