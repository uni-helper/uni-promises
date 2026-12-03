import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 保存图片到系统相册
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/image?id=saveimagetophotosalbum
 */
export const saveImageToPhotosAlbum: Promisified<
  typeof uni.saveImageToPhotosAlbum
> = promisify(uni.saveImageToPhotosAlbum);
