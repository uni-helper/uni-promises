import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取本机支持的 SOTER 生物认证方式
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/authentication?id=checkissupportsoterauthentication
 */
export const checkIsSupportSoterAuthentication: Promisified<
  typeof uni.checkIsSupportSoterAuthentication
> = promisify(uni.checkIsSupportSoterAuthentication);
