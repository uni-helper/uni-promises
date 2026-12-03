import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 开始 SOTER 生物认证
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/authentication?id=startsoterauthentication
 */
export const startSoterAuthentication: Promisified<
  typeof uni.startSoterAuthentication
> = promisify(uni.startSoterAuthentication);
