import { promisify } from "../utils";

// 官方类型里，地图上下文的方法都用回调。
// 调用方法时要写 `success`，才能拿到结果。
// 这里用映射类型，把方法改成返回 Promise。Promise 的值就是 `success` 回调的入参。
// 不要逐个写 `UniApp.MapContextXxxOptions`：uni-app x 的类型包没有这些名字。
// uni-app x 也只提供部分方法。
type SuccessCallback<Options> = Options extends { success?: infer Callback }
  ? NonNullable<Callback>
  : never;
type SuccessResult<Options> =
  SuccessCallback<Options> extends (...args: infer Args) => void
    ? Args[number]
    : never;
type PromisifiedMethod<
  Context,
  Name extends string,
> = Name extends keyof Context
  ? Context[Name] extends (options: infer Options) => void
    ? (options: Options) => Promise<SuccessResult<Options>>
    : never
  : // uni-app x 没有的方法保留原名，但不允许调用。这样不会把不存在的 API 当成可用。
    (options: never) => Promise<never>;

type MapContextMethodName =
  | "addCustomLayer"
  | "addGroundOverlay"
  | "addMarkers"
  | "fromScreenLocation"
  | "getCenterLocation"
  | "getRegion"
  | "getScale"
  | "includePoints"
  | "initMarkerCluster"
  | "moveAlong"
  | "moveToLocation"
  | "openMapApp"
  | "removeCustomLayer"
  | "removeGroundOverlay"
  | "removeMarkers"
  | "setCenterOffset"
  | "toScreenLocation"
  | "translateMarker"
  | "updateGroundOverlay";

type PromisifiedMapContext<Context> = {
  [Name in MapContextMethodName]: PromisifiedMethod<Context, Name>;
};

type UniMapContext = NonNullable<ReturnType<typeof uni.createMapContext>>;

/**
 * 地图上下文。
 *
 * 上下文上的回调式方法都返回 Promise。调用方式与其他 Promise 化的 API 一致。
 * 官方类型里的 `on` 和 `$getAppMap` 保持原样。
 */
export type MapContext = Omit<UniMapContext, MapContextMethodName> &
  PromisifiedMapContext<UniMapContext>;

const MAP_CONTEXT_METHODS: readonly MapContextMethodName[] = [
  "addCustomLayer",
  "addGroundOverlay",
  "addMarkers",
  "fromScreenLocation",
  "getCenterLocation",
  "getRegion",
  "getScale",
  "includePoints",
  "initMarkerCluster",
  "moveAlong",
  "moveToLocation",
  "openMapApp",
  "removeCustomLayer",
  "removeGroundOverlay",
  "removeMarkers",
  "setCenterOffset",
  "toScreenLocation",
  "translateMarker",
  "updateGroundOverlay",
];

/**
 * 获取地图上下文。
 *
 * 拿到上下文后，回调式方法已经 Promise 化，可以直接 `await`。
 *
 * 文档 https://uniapp.dcloud.net.cn/api/location/map?id=createmapcontext
 */
// biome-ignore lint/suspicious/noExplicitAny: Work as expected.
export const createMapContext = (mapId: string, componentInstance?: any) =>
  new Promise<MapContext>((resolve, reject) => {
    try {
      const context = uni.createMapContext(mapId, componentInstance);
      const target = context as unknown as Record<string, unknown>;
      for (const name of MAP_CONTEXT_METHODS) {
        const method = target[name];
        // uni-app x 只提供部分方法。缺失的方法保持原样，避免 bind 失败让整次调用 reject。
        if (typeof method === "function") {
          target[name] = promisify(method.bind(context));
        }
      }
      resolve(context as MapContext);
    } catch (error) {
      reject(error);
    }
  });
