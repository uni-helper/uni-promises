/**
 * 创建并返回 audio 上下文 audioContext 对象
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/audio-context?id=createinneraudiocontext
 */
export const createInnerAudioContext = (): ReturnType<
  typeof uni.createInnerAudioContext
> => uni.createInnerAudioContext();
