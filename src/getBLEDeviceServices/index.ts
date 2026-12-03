import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取蓝牙设备的所有服务
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/ble?id=getbledeviceservices
 */
export const getBLEDeviceServices: Promisified<
  typeof uni.getBLEDeviceServices
> = promisify(uni.getBLEDeviceServices);
