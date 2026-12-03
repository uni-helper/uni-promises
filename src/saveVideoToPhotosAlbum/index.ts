import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 保存视频到系统相册
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/video?id=savevideotophotosalbum
 */
export const saveVideoToPhotosAlbum: Promisified<
  typeof uni.saveVideoToPhotosAlbum
> = promisify(uni.saveVideoToPhotosAlbum);
