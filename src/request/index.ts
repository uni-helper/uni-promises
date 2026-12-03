import type { RequestPromise } from "../types";
import { mountTaskMethodToPromise, noop } from "../utils";

type RequestOptions = Parameters<typeof uni.request>[0];
type RequestResult = Parameters<NonNullable<RequestOptions["success"]>>[0];

/**
 * 发起网络请求
 *
 * 文档 https://uniapp.dcloud.net.cn/api/request/request?id=request
 */
export function request<T = RequestResult>(
  urlOrOptions: string | RequestOptions,
  options?: RequestOptions
) {
  const _options =
    typeof urlOrOptions === "string"
      ? { ...options, complete: options?.complete ?? noop, url: urlOrOptions }
      : {
          ...urlOrOptions,
          ...options,
          complete: urlOrOptions?.complete ?? options?.complete ?? noop,
        };
  const { success, fail } = _options;

  let task: object | undefined;
  const promise: RequestPromise<T> = new Promise((resolve, reject) => {
    _options.success = (r) => {
      success?.(r);
      resolve(r);
    };
    _options.fail = (e) => {
      fail?.(e);
      reject(e);
    };
    task = uni.request(_options);
  }) as unknown as RequestPromise<T>;

  mountTaskMethodToPromise<T>(task, promise);

  return promise;
}
