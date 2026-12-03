import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 获取设备内是否录入指纹等生物信息
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/authentication?id=checkissoterenrolledindevice
 */
export const checkIsSoterEnrolledInDevice: Promisified<
  typeof uni.checkIsSoterEnrolledInDevice
> = promisify(uni.checkIsSoterEnrolledInDevice);
