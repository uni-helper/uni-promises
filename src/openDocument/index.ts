import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 新开页面打开文档，支持格式 doc、xls、ppt、pdf、docx、xlsx、pptx
 *
 * 文档 https://uniapp.dcloud.net.cn/api/file/file?id=opendocument
 */
export const openDocument: Promisified<typeof uni.openDocument> = promisify(
  uni.openDocument
);
