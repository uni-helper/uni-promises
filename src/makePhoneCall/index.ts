import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 拨打电话
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/phone?id=makephonecall
 */
export const makePhoneCall: Promisified<typeof uni.makePhoneCall> = promisify(
  uni.makePhoneCall
);
