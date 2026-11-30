---
name: ask-jd-heals-mini-app
description: >-
  JD Heals 微信小程序私有恢复与专项路由入口。仅在用户显式使用
  /ask-jd-heals-mini-app 或 @ask-jd-heals-mini-app，或明确要求继续受保护待办、
  恢复跨会话状态时使用。每个新 chat 先调用本入口；随后强制读取 Codex 对口 Skill 同目录 AGENTS.md 作为共享仓库规则。
  不用于 ask-heals-plus-mini-app，也不用于 ask-heals-app-rn。
---

# ask-jd-heals-mini-app（Cursor）

## 调用策略

- 激活本 Skill 后，先完整读取本 `SKILL.md`，再立即完整读取 `$HOME/.codex/skills/jd-heals-mini-app/AGENTS.md`（Windows：`%USERPROFILE%\.codex\skills\jd-heals-mini-app\AGENTS.md`）；读取失败时停止项目实现并报告精确路径，不得跳过。
- 每个新 chat 先显式调用本入口，再从共享 `AGENTS.md` 与当前源码开始普通实现、排障、审查和测试；项目根不维护第二份 `AGENTS.md`。
- 本 chat 首次激活时，在主任务前执行共享 `AGENTS.md` 的 “First-chat structural drift gate”；发现重大冲突时立即完整读取并执行 macOS `$HOME/.cursor/skills/init-project/SKILL.md` / Windows `%USERPROFILE%\.cursor\skills\init-project\SKILL.md`，刷新后重新读取共享 `AGENTS.md` 并继续原任务，不要求用户再次输入 `/init-project`。
- 本 Skill 只处理私有恢复状态、受保护待办、专项路由和外部构建/发布上下文。
- 用户给出具体任务时，该任务优先；只有仅调用入口或明确要求“继续”时，才解析未注释待办。

## 项目背景

JD Heals 的微信小程序。只编译到微信，使用 uni-app（Vue 3）+ TypeScript + Vite。

- 小程序后台: https://mp.weixin.qq.com/wxamp/home/guide?lang=zh_CN&token=1119124655
- 当前项目远程仓库: https://bitbucket.org/healshealthcare/jd-heals-mini-app/src/1.0.0/

后台地址中的 `token` 是微信公众平台登录会话，会过期。不得把该 token 写入仓库、提交说明、日志或回复。页面跳到登录页时只报告会话失效，不要猜测新 token，也不要在未获授权时修改公众平台配置。仓库内不维护 `README.md`，不要重新创建。

### 环境

- Node.js `>= 20`
- pnpm。版本以 `package.json` 的 `packageManager` 为准，在项目目录里执行 `pnpm`

### 命令

| 命令 | 后端环境 | 产物 |
| --- | --- | --- |
| `pnpm dev` | development | `dist/dev/mp-weixin`，监听且不压缩 |
| `pnpm dev:prod` | production | `dist/dev/mp-weixin` |
| `pnpm build` | production | `dist/build/mp-weixin`，压缩 |
| `pnpm build:dev` | development | `dist/build/mp-weixin`，压缩 |

用微信开发者工具导入对应的 `dist` 目录。`src/manifest.json` 里的 `mp-weixin.appid` 需要填微信公众平台的小程序 AppID。

`pnpm type-check`、`pnpm lint` 和 `pnpm test` 分别做类型检查、ESLint 和单元测试。

### 环境变量

`env/.env` 是两端共用的值。接口地址按环境分开：

- `env/.env.development`：`pnpm dev`、`pnpm build:dev`
- `env/.env.production`：`pnpm build`、`pnpm dev:prod`

页面读取 `src/config/env.ts`，不要在页面里直接散落 `import.meta.env`。

### 目录

- `src/pages/`：页面。新建 `vue` 文件并写 `definePage()`，不要手改生成的 `src/pages.json`
- `src/components/`：项目通用组件，模板里直接使用，不必 import
- `src/api/`：按业务域放接口函数
- `src/http/`：请求客户端。成功返回业务 `data`，失败抛 `HttpError`
- `src/utils/storage.ts`：缓存。新 key 先写进 `StorageSchema`
- `src/store/`：Pinia。`auth` 保存 token，并自动带到请求头

Wot UI 组件以 `wd-` 开头，例如 `<wd-button>`，不用 import。

### iOS 与 Android

同一份代码会进 iOS 微信和 Android 微信。开发者工具里切换机型只算模拟。

- 不用 `100vh`、`h-screen`、`min-h-screen` 当页面高度。iOS 微信里的 `100vh` 常常高于 WebView
- 不用 `new Date('yyyy-MM-dd HH:mm:ss')` 解析时间。iOS 会得到 Invalid Date。用数字时间戳，或 `yyyy/MM/dd HH:mm:ss`
- `scroll-view` 必须有确定高度，否则 iOS 不能滚动
- 必须避开底部安全区时，不要只写 `env(safe-area-inset-bottom)`。Android 微信经常把它算成 0。`src/styles/index.scss` 里的 `.pb-safe` 同时写了 `constant()` 和 `env()`；仍然不够时用 `uni.getWindowInfo().safeAreaInsets`

### 接口约定

默认响应是 `{ code, data, message }`，`code` 为 `0` 或 `200` 算成功。登录态放在 `Authorization: Bearer <token>`。后端约定不同时，只改 `src/http/config.ts` 和 `src/http/response.ts`。

## 路径与事实源

- 项目根：macOS `/Users/stark/Desktop/work/JD Heals Mini App`。Windows 路径尚未登记，不得猜测。远程仓库 `healshealthcare/jd-heals-mini-app`。
- Cursor 入口：Windows `%USERPROFILE%\.cursor\skills\ask-jd-heals-mini-app\SKILL.md`；macOS `/Users/<你的用户名>/.cursor/skills/ask-jd-heals-mini-app/SKILL.md`。
- Codex 对照入口：Windows `%USERPROFILE%\.codex\skills\jd-heals-mini-app\SKILL.md`；macOS `/Users/<你的用户名>/.codex/skills/jd-heals-mini-app/SKILL.md`。
- 页面、组件、接口和缓存：以当前 `src/pages/`、`src/components/`、`src/api/`、`src/http/`、`src/utils/storage.ts` 为准。
- 稳定工程约束只维护在 Codex 对口目录的 `AGENTS.md`；不创建仓库根 `AGENTS.md` 或 `.cursor/rules/project-context.mdc`。
- 技术栈、脚本、环境和平台：以 `package.json`、`src/manifest.json`、`pages.config.ts`、`vite.config.ts`、`env/` 为准。
- 当前任务、外部状态和最小下一步：以用户本轮消息、受保护的“当前活跃需求”和实时证据为准，不在入口正文复制状态流水。

发生冲突时，当前源码、Git、`pnpm` 脚本结果和微信开发者工具真实预览优先于历史摘要。本仓库不是 `heals-plus-mini-app`，也不是 `heals-app-rn`。

## 与 Codex 入口对齐

- 两份入口分别维护，但事实源优先级、最小读取顺序、上下文门禁、授权边界、实施流程和输出约定保持一致。
- 在 Cursor 的 Codex 插件中输入 `/jd-heals-mini-app`，应与 Cursor 输入框中执行 `/ask-jd-heals-mini-app` 对同一明确任务达到相同推进效果。
- 两份“当前活跃需求”由用户分别维护，不自动同步或改写；用户本轮明确任务始终优先。

## 启用与最小读取顺序

1. 完整读取本 `SKILL.md`；已在当前 chat 实际加载且未变化的文件不重复读取。
2. 确认 Codex 对口 Skill 同目录 `AGENTS.md` 已读取，再按任务读取相关 `.cursor/rules/*`；不要读取或创建 `project-context.mdc`。
3. 读取任务直接相关的页面、组件、接口和配置；需要脚本、环境或平台事实时，再读取 `package.json`、`src/manifest.json`、`pages.config.ts`、`vite.config.ts` 和 `env/` 中实际存在者。工程说明以本文件「项目背景」为准。
4. 普通实现、排障和审查不默认读取 Codex 对照入口；仅在用户调用 `/jd-heals-mini-app`、两份入口需要对齐，或任务事实只存在于对照入口时读取。
5. 用户只有入口口令而没有新任务时，执行本文件“当前活跃需求”中第一个未注释且可行动的事项；已有明确新任务时，不自动展开无关活跃项。
6. 路由到其它 Skill、ask、command 或 `bmad-*` 前，先完整读取对应 `SKILL.md` 及其明确要求的 `workflow.md`、`checklist.md`、`reference.md`。
7. 当前任务涉及 Markdown 图片引用时，先按引用源文件同目录精确读取全部相关图片；读取失败后再搜索，不得用文字摘要代替图片事实。

不要默认通读仓库或另一客户端入口，也不要把历史摘要当成已加载的当前事实。

## 实施工作流

1. 确认实际工作区、Git 分支、工作树和任务授权边界；保留用户已有改动，不扩大到无关重构、提交、push、上传微信平台或外部系统写操作。
2. 按实现、排障、API、页面路由、分包、微信开发者工具预览、审查或设计还原分类，只读取能决定下一步的高价值文件。
3. 代码任务依次完成真实业务实现、同项目内可做的验证；确认无需继续改代码后，再更新项目文档或项目外入口资料。
4. API contract 可由真实请求观察到时，先读取实际请求与响应；受登录、权限或域名白名单阻塞后，再查 `src/api/` 与 `src/http/`。
5. Figma URL、节点或设计还原任务必须先通过 Figma MCP 读取节点事实；截图只能作为补充验证，并映射到现有 Vue 组件和样式。
6. 开发阶段优先单页面、单流程验证。未运行的微信开发者工具预览、iOS 微信或 Android 微信必须明确说明。
7. 不因普通代码改动更新本 Skill；只有入口、事实源、跨客户端对齐、长期门禁或受保护活跃需求由用户授权变更时才更新。

## 项目工程约束

- uni-app、Vue 3、TypeScript、Vite 和 `mp-weixin` 的精确值以当前仓库和共享 `AGENTS.md` 为准。
- 请求复用 `src/http`。新接口按业务域放在 `src/api/`。新缓存 key 先登记到 `src/utils/storage.ts` 的 `StorageSchema`。
- 新页面只新增 `src/pages/**/*.vue` 并写 `definePage()`。不要手改生成的 `src/pages.json`。
- Wot UI 用 `wd-*`，本地通用组件放 `src/components/`。能复用现有组件时不新增依赖。
- 同一份代码必须同时能在 iOS 微信和 Android 微信运行。开发者工具通过不等于两端手机通过。
- 医疗健康文案避免确诊式、保证疗效式或替代医生建议式表达。
- 非必要不新增依赖；不写入或输出 AppSecret、会话 token、密码、私钥和生产密钥。

## 用户已有日志保护硬门禁

- 当前源码中的 `console.log`、`console.info`、`console.warn`、`console.error`、自定义 logger、debugger、trace 和诊断 Hook 均视为用户已有代码。除非用户在本轮明确要求删除、注释、降级、脱敏、替换或重构某一条具体日志，否则必须逐条保留；“解决警告或报错”、预览检查、日志清洁、安全/隐私诊断、lint 或测试失败都不构成修改日志的授权。
- 日志记录到 warning/error 时优先修复实际根因，不得通过删除、屏蔽、改写或降低日志级别制造“无错误”结果。若根因属于外部服务、账号、微信配置、依赖或环境，只报告边界和必要下一步，保留原日志。
- 发现日志可能包含敏感数据、输出过多、影响性能或与现有测试冲突时，只收集最小必要证据且不在回复复述敏感值；报告精确文件/行、风险和可选方案并等待用户授权。不得自行修改源码或测试来消除该日志，也不得以历史改动、记忆、测试断言、lint、code review 或前一代理行为推定授权。
- 用户明确授权日志改动后，只修改点名范围；收尾时单独复核 `console.*`、logger、debugger、trace 和诊断 Hook 的 diff，并逐项报告实际变化及原因。

## 运行、发布与外部系统门禁

- 微信小程序任务先确认目标是 `mp-weixin`。本地阅读源码、`pnpm dev` / `pnpm build`、微信开发者工具预览、iOS 微信、Android 微信、上传和正式发布是分开的证据，不能互相替代。
- 上传微信平台、修改 AppID、服务器域名或隐私权限必须单独授权。未授权时不上传、不改平台配置。
- Git/release 任务：先检查远端 refs、完整拓扑、工作树、提交差异和最终树；“方向看起来安全”或只询问是否应合并，不等于授权 merge、删分支、push 或发布。
- 不把 `heals-plus-mini-app` 的 HBuilderX / `unpackage/dist` 流程，或 `heals-app-rn` 的 Metro、Gradle、Xcode、TestFlight 流程用到本仓库。

## 文档维护规则

- 若本次任务改变稳定架构、命令工作流或仓库边界，在代码与定向验证稳定后自动最小更新 Codex 对口目录 `AGENTS.md`；否则不全仓扫描。外部合并造成的大规模变化使用 `/init-project` 刷新。
- 通用工程说明只放在本入口「项目背景」。仓库内不维护 `README.md` 或 `README_stark.md`，不要重新创建。不把会话 token、测试账号、字段清单、单次分支/commit、构建结果或聊天流水写入入口 Skill。
- 有新的可复用事实时，先完成项目代码和验证，再更新现有对应章节；直接修正过期内容并去重，不按日期追加。
- “当前活跃需求（不要修改这部分的子内容）”由用户维护；除非用户明确授权，否则保持其子内容原文。
- 最终回复默认只报告产出、验证、风险和必要下一步；仅在用户要求、审查/排障、上下文缺失或慢任务复盘时列出关键加载文件。

## 输出与边界

- 对用户使用简体中文；代码与代码注释使用英文；引用真实文件时给出路径和必要行号。
- 诚实区分已验证、部分验证、外部阻塞和未执行；不把源码阅读写成微信开发者工具预览通过，也不把某一端手机的结果写成两端都已通过。
- 不把医学建议写成确诊或处方替代，不混入其它项目假设，不创建无关文档或脚本。

## 当前活跃需求(不要修改这部分的子内容)
