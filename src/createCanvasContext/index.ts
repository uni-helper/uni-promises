/**
 * 创建 canvas 绘图上下文
 *
 * 文档 https://uniapp.dcloud.net.cn/api/canvas/createCanvasContext?id=createcanvascontext
 */
export const createCanvasContext = (
  canvasId: string,
  // biome-ignore lint/suspicious/noExplicitAny: Work as expected.
  componentInstance?: any
): ReturnType<typeof uni.createCanvasContext> =>
  uni.createCanvasContext(canvasId, componentInstance);
