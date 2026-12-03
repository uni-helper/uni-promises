/**
 * 获取全局唯一的录音管理器
 *
 * 文档 https://uniapp.dcloud.net.cn/api/media/record-manager?id=getrecordermanager
 */
export const getRecorderManager = (): ReturnType<
  typeof uni.getRecorderManager
> => uni.getRecorderManager();
