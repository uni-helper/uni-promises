import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 增加手机通讯录联系人和联系方式
 *
 * 文档 https://uniapp.dcloud.net.cn/api/system/contact?id=addphonecontact
 */
export const addPhoneContact: Promisified<typeof uni.addPhoneContact> =
  promisify(uni.addPhoneContact);
