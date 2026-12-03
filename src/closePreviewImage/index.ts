import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 关闭预览图片
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/image?id=closepreviewimage
 */
export const closePreviewImage: Promisified<typeof uni.closePreviewImage> =
  promisify(uni.closePreviewImage);
