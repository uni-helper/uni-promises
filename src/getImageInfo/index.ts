import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取图片信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/image?id=getimageinfo
 */
export const getImageInfo: Promisified<typeof uni.getImageInfo> = promisify(
  uni.getImageInfo
);
