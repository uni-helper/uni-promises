import type { Promisified } from "../utils";
import { promisify } from "../utils";

/**
 * 选择用户的发票抬头，需要用户授权 scope.invoiceTitle
 *
 * 文档 https://uniapp.dcloud.net.cn/api/other/invoice-title?id=chooseinvoicetitle
 */
export const chooseInvoiceTitle: Promisified<typeof uni.chooseInvoiceTitle> =
  promisify(uni.chooseInvoiceTitle);
