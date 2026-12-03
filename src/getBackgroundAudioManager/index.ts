/**
 * 获取全局唯一的背景音频管理器 backgroundAudioManager
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/background-audio-manager?id=getbackgroundaudiomanager
 */
export const getBackgroundAudioManager = (): ReturnType<
  typeof uni.getBackgroundAudioManager
> => uni.getBackgroundAudioManager();
