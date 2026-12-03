import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 实人认证
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/facialRecognitionVerify.html#startfacialrecognitionverify, https://doc.dcloud.net.cn/uniCloud/frv/dev.html#start-frv
 */
export const startFacialRecognitionVerify: Promisified<
  typeof uni.startFacialRecognitionVerify
> = promisify(uni.startFacialRecognitionVerify);
