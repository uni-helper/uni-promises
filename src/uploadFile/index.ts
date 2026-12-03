import type { UploadFilePromise } from "../types";
import { mountTaskMethodToPromise, noop } from "../utils";

type UploadFileOptions = Parameters<typeof uni.uploadFile>[0];
type UploadFileResult = Parameters<
  NonNullable<UploadFileOptions["success"]>
>[0];

/**
 * 上传文件
 *
 * 文档 https://uniapp.dcloud.net.cn/api/request/network-file?id=uploadfile
 */
export function uploadFile<T = UploadFileResult>(
  urlOrOptions: string | UploadFileOptions,
  options?: UploadFileOptions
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
  const promise: UploadFilePromise<T> = new Promise((resolve, reject) => {
    _options.success = (r) => {
      success?.(r);
      resolve(r);
    };
    _options.fail = (e) => {
      fail?.(e);
      reject(e);
    };
    task = uni.uploadFile(_options);
  }) as unknown as UploadFilePromise<T>;

  mountTaskMethodToPromise<T>(task, promise);

  return promise;
}
