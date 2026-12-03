import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 从本地相册选择图片或使用相机拍照
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/image?id=chooseimage
 */
export const chooseImage: Promisified<typeof uni.chooseImage> = promisify(
  uni.chooseImage
);
