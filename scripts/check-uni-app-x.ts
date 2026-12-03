// 在 @dcloudio/uni-app-x 类型包下检查本仓库源码和构建产物。
// 这个类型包的 d.ts 缺少 UTS 和 Vue 的编译期全局，tsc 会报第三方错误。
// 这里只让本仓库文件的错误决定退出码。
import { spawnSync } from "node:child_process";
import process from "node:process";

const configs = ["tsconfig.uni-app-x.json", "tsconfig.uni-app-x-dist.json"];
let failed = false;

for (const config of configs) {
  const result = spawnSync("npx", ["tsc", "-p", config], {
    encoding: "utf8",
    shell: process.platform === "win32",
  });
  const lines = `${result.stdout ?? ""}${result.stderr ?? ""}`
    .split("\n")
    .filter((line) => line.includes("error TS"))
    .filter((line) => !line.includes("node_modules"));
  if (lines.length > 0) {
    failed = true;
    console.error(lines.join("\n"));
  }
}

if (failed) {
  process.exit(1);
}
console.log("uni-app-x typecheck: no errors in this package");
