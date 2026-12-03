import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 打开视频编辑器
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/video?id=openvideoeditor
 */
export const openVideoEditor: Promisified<typeof uni.openVideoEditor> =
  promisify(uni.openVideoEditor);
