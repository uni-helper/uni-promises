/**
 * 创建音视频处理容器，最终可将容器中的轨道合成一个视频
 *
 * 微信小程序需基础库 `2.9.0`，插件内使用需基础库 `2.10.0`。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/media-container.html
 */
export const createMediaContainer = (): ReturnType<
  typeof uni.createMediaContainer
> => uni.createMediaContainer();
