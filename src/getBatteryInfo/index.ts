import { promisify } from "../utils";

// uni-app x 的 getBatteryInfo 是需要单独安装的 ext api。
/**
 * 获取设备电量
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/batteryInfo.html
 */
export const getBatteryInfo = promisify(uni.getBatteryInfo);
