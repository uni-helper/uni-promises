/**
 * 创建并返回 camera 组件的上下文 cameraContext 对象
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/camera-context
 */
export const createCameraContext = (): ReturnType<
  typeof uni.createCameraContext
> => uni.createCameraContext();
