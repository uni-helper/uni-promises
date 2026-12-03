import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 拍摄视频或从手机相册中选视频，返回视频的临时文件路径。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/video?id=choosevideo
 */
export const chooseVideo: Promisified<typeof uni.chooseVideo> = promisify(
  uni.chooseVideo
);
