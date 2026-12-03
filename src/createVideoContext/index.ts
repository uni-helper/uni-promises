/**
 * 创建并返回 video 上下文 videoContext 对象
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/video-context?id=createvideocontext
 */
export const createVideoContext = (
  videoId: string,
  // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
  componentInstance?: any
): ReturnType<typeof uni.createVideoContext> =>
  uni.createVideoContext(videoId, componentInstance);
