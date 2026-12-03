import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 预览图片
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/image?id=previewimage
 */
export const previewImage: Promisified<typeof uni.previewImage> = promisify(
  uni.previewImage
);
