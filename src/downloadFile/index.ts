import type { DownloadFilePromise } from "../types";
import { mountTaskMethodToPromise, noop } from "../utils";

type DownloadFileOptions = Parameters<typeof uni.downloadFile>[0];
type DownloadFileResult = Parameters<
  NonNullable<DownloadFileOptions["success"]>
>[0];

/**
 * 下载文件
 *
 * 文档 https://uniapp.dcloud.net.cn/api/request/network-file?id=downloadfile
 */
export function downloadFile<T = DownloadFileResult>(
  urlOrOptions: string | DownloadFileOptions,
  options?: DownloadFileOptions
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
  const promise: DownloadFilePromise<T> = new Promise((resolve, reject) => {
    _options.success = (r) => {
      success?.(r);
      resolve(r);
    };
    _options.fail = (e) => {
      fail?.(e);
      reject(e);
    };
    task = uni.downloadFile(_options);
  }) as unknown as DownloadFilePromise<T>;

  mountTaskMethodToPromise<T>(task, promise);

  return promise;
}
