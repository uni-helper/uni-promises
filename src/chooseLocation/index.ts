import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 打开地图选择位置。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/location/location?id=chooselocation
 */
export const chooseLocation: Promisified<typeof uni.chooseLocation> = promisify(
  uni.chooseLocation
);
