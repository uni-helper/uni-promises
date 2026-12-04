// 这里的测试对象是 dist。先运行构建，再执行 `pnpm test`。
import assert from "node:assert/strict";
import test from "node:test";

const component = { id: "component" };
let canvasComponent;
let aborted = false;
let chunkCallback;
let closed;
let messageCallback;
let progressCallback;
let socketTask;

globalThis.uni = {
  canvasToTempFilePath(options, instance) {
    canvasComponent = instance;
    options.success({ tempFilePath: "/tmp/a.png" });
  },
  connectSocket(options) {
    socketTask = {
      send(data) {
        this.sent = data;
      },
      close(value) {
        closed = value;
      },
      onMessage(callback) {
        messageCallback = callback;
      },
    };
    options.success({ errMsg: "connectSocket:ok" });
    return socketTask;
  },
  createMapContext() {
    return {
      getCenterLocation(options) {
        options.success({ latitude: 1, longitude: 2 });
      },
    };
  },
  downloadFile(options) {
    const task = {
      abort() {
        aborted = true;
      },
      onProgressUpdate(callback) {
        progressCallback = callback;
      },
    };
    setTimeout(() => options.success({ tempFilePath: "/tmp/b" }), 0);
    return task;
  },
  getBatteryInfo(options) {
    options.success({ level: 80 });
  },
  request(options) {
    const task = {
      onChunkReceived(callback) {
        chunkCallback = callback;
      },
    };
    options.success({ data: "ok" });
    return task;
  },
};

globalThis.getApp = () => ({ globalData: {} });

const {
  canvasToTempFilePath,
  connectSocket,
  createMapContext,
  downloadFile,
  getApp,
  getBatteryInfo,
  promisify,
  request,
} = await import(new URL("../dist/index.mjs", import.meta.url));

test("promisify resolves and keeps the caller callback", async () => {
  let seen;
  const result = await promisify((options) => options.success({ value: 1 }))({
    success: (value) => {
      seen = value;
    },
  });
  assert.deepEqual(result, { value: 1 });
  assert.deepEqual(seen, { value: 1 });
});

test("promisify rejects and keeps the caller callback", async () => {
  let seen;
  await assert.rejects(
    () =>
      promisify((options) => options.fail("boom"))({
        fail: (error) => {
          seen = error;
        },
      }),
    (error) => error === "boom"
  );
  assert.equal(seen, "boom");
});

test("promisify passes the later arguments to the API", async () => {
  const result = await canvasToTempFilePath({ canvasId: "c" }, component);
  assert.deepEqual(result, { tempFilePath: "/tmp/a.png" });
  assert.equal(canvasComponent, component);
});

test("request returns a promise with task methods", async () => {
  let seen;
  const promise = request({ url: "https://example.com" });
  assert.equal(typeof promise.abort, "function");
  promise.onChunkReceived((result) => {
    seen = result;
  });
  chunkCallback({ data: new ArrayBuffer(1) });
  assert.equal(seen.data.byteLength, 1);
  assert.deepEqual(await promise, { data: "ok" });
});

test("connectSocket mounts the SocketTask methods", async () => {
  const promise = connectSocket({ url: "wss://example.com" });
  assert.equal(typeof promise.send, "function");
  promise.send({ data: "hi" });
  assert.deepEqual(socketTask.sent, { data: "hi" });
  let received;
  promise.onMessage((result) => {
    received = result;
  });
  messageCallback({ data: "hello" });
  assert.deepEqual(received, { data: "hello" });
  promise.close({ code: 1000 });
  assert.deepEqual(closed, { code: 1000 });
  assert.deepEqual(await promise, { errMsg: "connectSocket:ok" });
});

test("downloadFile mounts progress and abort", async () => {
  const promise = downloadFile({ url: "https://example.com" });
  const seen = [];
  promise.onProgressUpdate((result) => {
    seen.push(result);
  });
  progressCallback({ progress: 100 });
  promise.abort();
  assert.equal(aborted, true);
  assert.deepEqual(seen, [{ progress: 100 }]);
  assert.deepEqual(await promise, { tempFilePath: "/tmp/b" });
});

test("createMapContext promisifies only the methods that exist", async () => {
  const context = await createMapContext("map");
  assert.deepEqual(await context.getCenterLocation({}), {
    latitude: 1,
    longitude: 2,
  });
  assert.equal(context.getRegion, undefined);
});

test("getBatteryInfo and getApp", async () => {
  assert.deepEqual(await getBatteryInfo(), { level: 80 });
  assert.deepEqual(await getApp({ allowDefault: true }), { globalData: {} });
  globalThis.getApp = () => {
    throw new Error("no app");
  };
  await assert.rejects(() => getApp(), { message: "no app" });
});
