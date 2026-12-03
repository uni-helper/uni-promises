import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 使用地图查看位置
 *
 * 文档 https://uniapp.dcloud.net.cn/api/location/open-location?id=openlocation
 */
export const openLocation: Promisified<typeof uni.openLocation> = promisify(
  uni.openLocation
);
