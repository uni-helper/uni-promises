import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 支付
 *
 * 文档 https://uniapp.dcloud.net.cn/api/plugins/payment?id=requestpayment
 */
export const requestPayment: Promisified<typeof uni.requestPayment> = promisify(
  uni.requestPayment
);
