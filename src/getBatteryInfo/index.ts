import { promisify } from "../utils";

// uni-app x 的类型包没有内置 getBatteryInfo（它是需要单独下载的 ext api）。
// 用 Extract 取 `uni` 上的同名方法：有则是完整方法类型，没有则参数退化为 undefined。
type GetBatteryInfo = (typeof uni)[Extract<keyof typeof uni, "getBatteryInfo">];
type GetBatteryInfoOptions = Parameters<GetBatteryInfo>[number];
type GetBatteryInfoResult = Parameters<
  NonNullable<NonNullable<GetBatteryInfoOptions>["success"]>
>[number];

/**
 * 获取设备电量
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/batteryInfo.html
 */
export const getBatteryInfo = promisify(
  (uni as unknown as Record<"getBatteryInfo", GetBatteryInfo>).getBatteryInfo
) as (options?: GetBatteryInfoOptions) => Promise<GetBatteryInfoResult>;
