// 从全局 `uni` 推导类型。不要把 `UniApp.*` 或 `UniNamespace.*` 的请求类型名写死。
// `@dcloudio/types` 的请求类型叫 RequestOptions、UploadFileOption 等。
// 直接引用这些名字会把声明绑定到当前版本，所以从 `uni` 的方法签名反推。
type UniRequestOptions = Parameters<typeof uni.request>[0];
type UniRequestResult = Parameters<
  NonNullable<UniRequestOptions["success"]>
>[0];
type UniDownloadFileOptions = Parameters<typeof uni.downloadFile>[0];
type UniDownloadFileResult = Parameters<
  NonNullable<UniDownloadFileOptions["success"]>
>[0];
type UniUploadFileOptions = Parameters<typeof uni.uploadFile>[0];
type UniUploadFileResult = Parameters<
  NonNullable<UniUploadFileOptions["success"]>
>[0];
type UniSocketTask = ReturnType<typeof uni.connectSocket>;

/**
 * `connectSocket` 返回的 Promise。
 * 它挂载原生 SocketTask 的方法。
 */
export type ConnectSocketPromise<T = { errMsg: string }> = Promise<T> &
  UniSocketTask;

/**
 * 通用任务 Promise。
 * 它在原生 Promise 上增加 abort 和响应头监听。
 * 能力与 `uni.request`、`uni.uploadFile`、`uni.downloadFile` 返回的 task 一致。
 */
export interface TaskPromise<T = { errMsg: string }> extends Promise<T> {
  abort: () => void;
  offHeadersReceived: (
    // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
    callback: (result: { header: Record<string, any> }) => void
  ) => void;
  onHeadersReceived: (
    // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
    callback: (result: { header: Record<string, any> }) => void
  ) => void;
}

/**
 * `request` 返回的 Promise。
 * 它支持订阅分块接收（流式响应）。
 */
export interface RequestPromise<T = UniRequestResult> extends TaskPromise<T> {
  offChunkReceived: (
    callback?: (result: { data: ArrayBuffer }) => void
  ) => void;
  onChunkReceived: (callback: (result: { data: ArrayBuffer }) => void) => void;
}

/**
 * `downloadFile` 返回的 Promise。
 * 它支持订阅下载进度。
 */
export interface DownloadFilePromise<T = UniDownloadFileResult>
  extends TaskPromise<T> {
  offProgressUpdate: (
    callback: (result: {
      progress: number;
      totalBytesWritten: number;
      totalBytesExpectedToWrite: number;
    }) => void
  ) => void;
  onProgressUpdate: (
    callback: (result: {
      progress: number;
      totalBytesWritten: number;
      totalBytesExpectedToWrite: number;
    }) => void
  ) => void;
}

/**
 * `uploadFile` 返回的 Promise。
 * 它支持订阅上传进度。
 */
export interface UploadFilePromise<T = UniUploadFileResult>
  extends TaskPromise<T> {
  offProgressUpdate: (
    callback: (result: {
      progress: number;
      totalBytesSent: number;
      totalBytesExpectedToSend: number;
    }) => void
  ) => void;
  onProgressUpdate: (
    callback: (result: {
      progress: number;
      totalBytesSent: number;
      totalBytesExpectedToSend: number;
    }) => void
  ) => void;
}
