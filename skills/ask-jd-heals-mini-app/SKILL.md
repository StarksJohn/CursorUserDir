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

| 命令             | 后端环境    | 产物                               |
| ---------------- | ----------- | ---------------------------------- |
| `pnpm dev`       | development | `dist/dev/mp-weixin`，监听且不压缩 |
| `pnpm dev:prod`  | production  | `dist/dev/mp-weixin`               |
| `pnpm build`     | production  | `dist/build/mp-weixin`，压缩       |
| `pnpm build:dev` | development | `dist/build/mp-weixin`，压缩       |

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

开发环境请求 `https://patient-gateway-hk-dev.healshealthcare.com.cn/api`。正式环境请求 `https://patient-gateway-hk.healshealthcare.com.cn/api`。`/api` 前缀已包含在这两个地址里。成功响应是 HTTP 2xx 且 `{ success: true, data }`。登录态是 `Authorization: Bearer <token>`，每个请求另带 `x-client-id` 与 `x-client-secret`。没有 WebSocket。客户端凭证只放在 `env/`，不要写入本 Skill。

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
<!-- - 结合日志解决当前联调的真机里正在 打开调试的 图1 页面的以下问题( 如果是小程序前端问题直接修正, 如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员)  :    -->

<!-- - 只重载手机上当前这个包：在「真机调试」窗口按 Command+R。主窗口里的「编译」刷新的是模拟器。 -->

<!-- - 我现在准备重新走一遍 微信开发者工具 里的 模拟器里所在的当前页面的操作流程 , 你准备根据代码逻辑和页面截图实时监听 我的实际操作 ,同时根据 API 返回的日志和其它逻辑日志来判断 我操作后的逻辑是否正确,以及页面实时显示的 UI数据 是否正确, 也就是我在页面上操作的每一步,你都要监听相关的 API 日志 和 执行的代码逻辑 等是否都正确, 并且根据操作前 页面的状态 来判断 操作后的代码执行逻辑是否正确以及页面的显示状态是否正确; 不要遗漏最新的 API 日志; 如果是小程序前端问题直接修正 ; 如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员; 你准备好了告诉我,我再开始操作  -->

<!-- - 把当前项目的 `dev` 环境 `debug` 包运行到当前 Mac 系统已安装的`微信开发者工具`里，直到开发者工具模拟器前台打开的是这个小程序，并且之后只改页面、组件、文案或接口代码时，模拟器能在 dev 产物更新后重新编译刷新。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走项目已有的 `pnpm dev`（`uni -p mp-weixin`，development mode，监听），并让微信开发者工具打开 dev 产物。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload`、`cli auto-preview`、`cli preview` 和发行上传。本任务不连接 Android 真机，不要求手机微信前台。禁止使用 HBuilderX 编译，禁止 `cli publish`，禁止改用 `dist/build/mp-weixin` 或 `unpackage/dist`。禁止新建 npm 或 pnpm 脚本。`pnpm dev` 是长期监听进程，必须放在后台，不要等它退出。
  1. 定位工具：当场查找微信开发者工具，不查找、不启动 HBuilderX。macOS 命令行是 `<安装路径>/Contents/MacOS/cli`。先执行 `cli -h`，确认有 `open`。没有 `open` 就停止。找不到微信开发者工具就停止并报告查找范围，不要擅自安装。
  2. 确认 dev 接口：本仓库没有 `apis/index.js`。dev 接口只来自 `env/.env.development` 的 `VITE_API_BASE_URL`，由 `pnpm dev` 按 development mode 打进产物，页面通过 `src/config/env.ts` 读取。读取这两个文件。`VITE_API_BASE_URL` 缺失就停止。文件里仍是占位域名时只在报告里写明，不要猜真实域名，不要把 `env/.env.production` 的地址写进 development，也不要在页面或接口代码里写死域名。secret、测试账号、AppSecret 和后台 URL 里的 token 不得写入 Skill、提交说明或回复。不要提交，不要 push。
  3. 编译 debug 产物：在项目根执行 `pnpm dev`，放到后台。项目根是 `/Users/stark/Desktop/work/JD Heals Mini App`，路径含空格，命令和参数必须加引号。产物目录必须是项目根下的 `dist/dev/mp-weixin`。禁止改用 `dist/build/mp-weixin`。该目录的 `project.config.json` 必须含有 appid 和 projectname。AppID 以当前 `src/manifest.json` 的 `mp-weixin.appid` 为准。该值是空字符串、`null` 或 `touristappid` 时，只有 `git show HEAD:src/manifest.json` 里存在可用微信 AppID 才写回去；仓库还没有提交或 git 里也没有可用 AppID 就停止，不要新造 AppID，不要改顶层 DCloud `appid`。
  4. 打开开发者工具：微信开发者工具必须打开上述 dev 目录。已经打开该目录时，不要再开第二个项目。尚未打开时执行 `cli open --project "<dev 产物绝对路径>"`。开发者工具「设置 -> 安全设置」的服务端口未开启时，只在本机开发者工具里打开该开关后再执行 `cli open`。不要猜端口，不要做 `adb reverse`，不要改微信公众平台配置。
  5. 选择快路径或重新打开：`pnpm dev` 监听还在、开发者工具已经打开上述 dev 目录，并且这次只改了 `src/pages/`、`src/components/`、`src/api/`、`src/http/`、`src/store/`、`src/utils/`、`src/styles/` 时，走快路径。快路径不关闭微信开发者工具、不重新导入项目。等 `dist/dev/mp-weixin` 新于上次编译后，让开发者工具重新编译当前项目。改动涉及 `src/manifest.json`、`pages.config.ts`、`env/`、`vite.config.ts`、新增静态资源，或开发者工具没有打开 dev 目录时，确认 `pnpm dev` 已重新编译，并在需要时执行 `cli open --project "<dev 产物绝对路径>"`。
  6. 代码更新后的刷新：保存上述源码后，正在运行的 `pnpm dev` 会更新 `dist/dev/mp-weixin`。产物变新就让微信开发者工具重新编译该 dev 目录。这是本任务在 Mac 模拟器上看到最新 UI 的路径。代码热重载只更新当前已打开的开发者工具模拟器，不能把它当成手机已经更新。用户本轮没有另行要求断点或真机时，不要启动真机调试，不要执行 `cli auto-preview`。
  7. 验收：微信开发者工具当前打开的项目路径是项目根下的 `dist/dev/mp-weixin`，模拟器已经展示本小程序页面，而不是空白项目或 `dist/build/mp-weixin`。编译输出没有阻塞运行的红色报错。最终报告写明走的是快路径还是重新打开、dev 产物路径、`env/.env.development` 的 `VITE_API_BASE_URL` 是否被这次 dev 编译使用、开发者工具打开结果，以及没有上传、没有自动预览到手机、没有提交。编译失败或开发者工具未登录导致项目打不开时停止并说明，不要改微信公众平台配置。 -->

- 把当前项目的 dev 环境 debug 包用真机调试运行到当前 adb 已连接的 Android 真机上，并启动独立于聊天的后台自动刷新。先复用健康会话，macOS 冷启动默认直接用「二维码真机调试」。用户只需在确有必要时扫码或授权，接通后主动完成真机验收和监听启动，不等用户再发指令。Codex、Cursor 或任意编辑器保存后，新包编译成功且产物稳定后立即触发同一台手机的刷新，不等测试、聊天结束或下一次保存。优先免扫码，确认需要扫码时立即展示有效调试码并在接入后自动验收。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。真机时区按东八区核对。本任务只走项目已有的 `pnpm dev` 和微信开发者工具真机调试。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload`、`cli preview`、`cli auto-preview` 和发行上传。禁止把 `cli auto` 当成真机调试。禁止使用 HBuilderX 编译，禁止 `cli publish`，禁止改用 `dist/build/mp-weixin` 或 `unpackage/dist`。禁止新建 npm 或 pnpm 脚本。`pnpm dev` 是长期监听进程，必须放在后台，不要等它退出。
  1. 锁定设备：`adb devices -l` 只接受状态为 `device` 的一台手机。没有手机就停止。多于一台时列出序列号和 model 后停止，不要猜。后续 adb 命令都带 `-s <serial>`。用 `adb -s <serial> shell getprop persist.sys.timezone` 核对是否为 `Asia/Shanghai`。不一致只写入报告，不因此重装微信。
  2. 定位工具：当场查找微信开发者工具，不查找、不启动 HBuilderX。macOS 命令行是 `<安装路径>/Contents/MacOS/cli`，同目录有 `wechatide`；Windows 命令行是 `<安装路径>/cli.bat`。先执行 `cli -h`，确认有 `open` 和 `islogin`。`wechatide` 不在 PATH 时，macOS 直接使用 `<安装路径>/Contents/MacOS/wechatide`，Windows 使用安装目录里的 `wechatide.cmd`，不要为此重新下载开发者工具，也不要猜盘符。再执行 `wechatide automation_viewport_action -h`、`wechatide get_simulator_console -h` 和 `wechatide get_simulator_network -h`。帮助里不支持 `--action remote` 和 `--auto` 的组合，或缺少 `get_simulator_console` 或 `get_simulator_network` 就停止。找不到微信开发者工具就停止并报告查找范围，不要擅自安装。`wechatide` 必须在可访问本机桌面的环境执行，不要在沙箱里执行。
  3. 确认 dev 接口：本仓库没有 `apis/index.js`。dev 接口只来自 `env/.env.development` 的 `VITE_API_BASE_URL`，由 `pnpm dev` 打进产物。读取 `env/.env.development` 和 `src/config/env.ts`。键缺失就停止。仍是占位域名时只在报告里写明，不要猜真实域名，不要把 production 地址写进 development，不要在源码里写死域名。secret、测试账号、AppSecret 和后台 URL 里的 token 不得写入 Skill、提交说明或回复。不要提交，不要 push。
  4. 编译 debug 产物：复用本项目正在运行的 development 监听，没有才在项目根后台执行 `pnpm dev`。从此时开始记录成功编译批次和产物基线，复用时核对已有输出与当前源码匹配，不能复用 `dev:prod`。项目根路径含空格，必须加引号。产物目录必须是项目根下的 `dist/dev/mp-weixin`。禁止改用 `dist/build/mp-weixin`。微信开发者工具打开这个 dev 目录；该目录的 `project.config.json` 必须含有 appid 和 projectname。AppID 以当前 `src/manifest.json` 的 `mp-weixin.appid` 为准。该值是空字符串、`null` 或 `touristappid` 时，先查 `git show HEAD:src/manifest.json`，仅当 HEAD 有可用微信 AppID 且用户已单独授权恢复时才写回，否则停止并说明；仓库还没有提交或 git 里也没有可用 AppID 就停止，不要新造 AppID，不要改顶层 DCloud `appid`。已经打开该目录时，不要再开第二个项目。 按进程工作目录、命令、最近成功编译和产物内的 development 接口核实。记录可持续读取的编译输出位置、源文件快照和运行文件指纹，先取基线再连接，编译失败不发包。
  5. 首次启动和后续刷新都复用已打开的 dev 项目，无需等下一次保存。尚未打开时执行 `cli open --project "<dev 产物绝对路径>"`。普通源码变更走快路径，不关闭微信、不重新导入项目。涉及 `src/manifest.json`、`pages.config.ts`、`env/`、`vite.config.ts` 或新增静态资源时，重新核对第 3、4 步，确认配置生效、产物完整且 AppID 仍匹配，后台发现项目关闭按第 9 步处理。 用项目窗口的实际路径核对，不能仅看标题。`cli open` 超时先检查窗口、登录和服务端口，已打开就接管，不重复导入。
  6. 先检查会话。开发者工具「设置 → 安全设置」的服务端口未开启时停止并说明，不猜端口。`cli islogin` 未登录才执行 `cli login`，登录码与真机调试码分开。手机微信与开发者工具须同账号且在线。发包前按第 9 步检查后台状态、取得互斥锁或交由健康实例处理，枚举独立「真机调试」窗口，包括被遮挡的窗口。
     - 已有匹配项目、设备、服务和连接均正常的会话时，直接按第 8 步读取日志并核对手机，再接管第 9 步。已确认当前包就不重发，不拉回聊天列表，不切调试模式。发现未同步的新包时按刷新流程补刷。无法确定项目、设备或包版本时先查证，不能把旧会话当成最新包。
     - 仅在首次连接且无可用会话时执行本段。用 `adb -s <serial> shell monkey -p com.tencent.mm -c android.intent.category.LAUNCHER 1` 拉起微信，核对实际前台。adb 只做设备核对、拉起微信和截图，不传包。仅手机有旧浮窗且桌面确认没有对应会话、确实妨碍扫码时，才提示用户结束残留调试并回到微信。不得主动结束健康会话。
  7. 首次连接按以下顺序执行。目标是拿到可读的独立窗口。同一阻塞连续 3 次无进展停止并报告，保留脱敏命令与错误，不把只读观察或等待扫码算作重试。
     - 本项目在 macOS 已验证「自动命令超时后，Android 扫码可建立独立窗口」。下次冷启动默认直接走下方扫码路径，已有健康会话优先复用。用户要求自动优先、其他环境或有更新的自动接入成功证据时，若没有有效调试码，只尝试一次 `wechatide -c Cursor automation_viewport_action --project "<dev 产物绝对路径>" --action remote --auto`。两端 `-c` 均用 `Cursor`。授权弹窗客户端不符立即停止并报告名称，不能改名重试。需要授权或确认时提示用户，等待期间不重复触发。
     - 出现 `timeout waiting for automator response`、非零退出或成功提示时，都先核对本轮窗口、启动日志和手机。按当前时间和项目筛选开发者工具日志，macOS 可在 `~/Library/Application Support/微信开发者工具/*/WeappLog/logs/` 查 `progressSuccess` 与 `RemoteDebugWindow`。前者仅说明调试包发送阶段成功，后者辅助定位窗口。仍在编译或启动时短轮询，发送完成后约 30 秒复核，有进展可延至 60 秒。已连接立即接管，禁止因命令超时重发。仍无独立窗口、只停在启动页或仅旧浮窗时，直接转扫码，不反复点「编译并自动调试」。
     - **扫码接入**。在已确认路径的项目工具栏点「真机调试 → 二维码真机调试 → Android/鸿蒙 系统」。优先复用有效码，手机与 Mac 在可互通局域网时优先勾选「局域网模式」。等当前调试码生成后让用户用原手机微信扫码，保持二维码可见，不把码写进日志、文件或回复。若工具已提供有效真机调试码，不重新生成。只在过期或明确失效后重试。不能用登录码、预览码或体验版码代替。
     - 等待扫码时保留项目、编译监听和二维码，观察独立窗口，接入即继续。若必须中断，用户说「已扫码」「窗口已出现」或「继续」时从第 6 步复核后接管，不从头发包。局域网失败先查手机提示、实际调试地址、同网段网卡和监听端口，已切广域网且接通则保留。仍失败时可切换二维码面板的局域网选项尝试另一模式，不改系统网络、代理或公众平台设置。
  8. 验收真机会话。先读日志，再核对手机。记录窗口标识、时间、机型、连接状态和服务状态。必须与当前项目和原手机匹配，连接与服务正常。
     - 执行 `wechatide -c Cursor get_simulator_console --project "<dev 产物绝对路径>" --command "grep -n ."` 和 `wechatide -c Cursor get_simulator_network --project "<dev 产物绝对路径>" --command "grep -n ."`。这两条命令返回 Console 与 Network 的文本。返回空字符串只表示这次 grep 没有命中；先确认真机调试已经连上，再各读一次。仍然为空就写明未取得对应文本。输出含 `devtools`、模拟器机型或来源不明时只作辅助。以独立窗口实际选中的 Console、Network 面板文本为准。macOS 可用辅助功能读取，确认标签选中并等待内容更新。嵌套 WebView 较深时遍历到日志行和请求单元格（深度 30 可能截断，可放宽到 95 并限制输出），不能因浅层树为空就认定没日志。权限受限时指出具体缺口，不反复发包。
     - Console 核对 `[app] launched: env=development` 和本次 dev 接口。Network 核对同一会话请求名或路径、状态、耗时和请求数，不固定接口名或要求登录。空面板、无请求、日志缺失分别说明，不能用模拟器记录补齐。报告仅保留脱敏摘要，去掉查询敏感值、`accessToken`、`Authorization`、`x-client-secret`、`phoneCode`、手机号和账号，只说明是否有登录态证据。
     - `adb -s <serial> exec-out screencap -p` 临时保存并核对手机微信前台确实显示本小程序正文，排除聊天列表、旧画面、白屏和启动页。已打开 vConsole 时分别截取 Console 与 Network。截图、手机「已连接」浮窗和调试包发送成功均不能替代独立窗口日志。
  9. 启动并保留自动刷新。首次调试后必须实际启动或复用独立于聊天回合的后台监听进程，不能只留下 `pnpm dev` 或约定下次对话再刷。
     - 两端共用仓库外用户临时目录和互斥锁。兼容现有 macOS 监听，目录为 `$TMPDIR/jd-heals-<标识>/`，标识取项目绝对路径、微信 AppID、serial 依次直接拼接后 UTF-8 编码的 SHA-256 前 16 位小写十六进制。核对 `pid`、`lock`、`state.json`、进程命令、项目和连续两次递增心跳。健康实例直接复用，身份不明不杀进程、不抢锁。首次连接、接管与刷新串行，防止两个客户端重复发包。
     - 使用已有运行时内联启动，macOS 可用 Python `subprocess.Popen(..., start_new_session=True)`，通过标准输入传入内联程序并关闭写端，输出脱离聊天终端，进程持有文件锁。先验证后台自身能读取目标窗口和编译输出。启动命令退出后复核 PID、锁、心跳和就绪状态。只写脱敏状态，含批次、时间、编译位置、待处理与已验证指纹、最近刷新结果和暂停原因。禁止硬编码本次 PID、窗口、网卡、日志路径或设备号。
     - 心跳递增只证明进程存活。若已在等扫码或授权，复用原进程和提示，持续观察接入，不抢锁、不重发。其它情况下若状态为 `paused` 或只能读到窗口标题，先复核 adb、窗口列表和权限，重新获取开发者工具的完整辅助功能树，再按新窗口标识复读机型、连接、服务和项目路径，不能直接判定会话关闭。后台也要有界重查并保留待处理批次。确认状态恢复到 `watching` 且心跳继续递增后才报就绪，否则报告具体暂停原因，不重复启动或发包。
     - 监听磁盘上的 `src/`（包括页面、组件、样式、文案、接口、公共模块和静态资源）及第 5 步配置的新增、修改、删除和原子替换。忽略生成的 `src/pages.json`、日志、工具自身写入及不参与运行包的测试文件。优先用系统文件事件，轮询兜底间隔 200 ms，只查变化和日志增量，空闲时不反复计算全包指纹。末次有效保存后防抖 300 ms，与编译、设备和窗口预检并行计时。关联本轮编译成功信号，等 `dist/dev/mp-weixin` 写入稳定后比较运行文件相对路径和内容指纹，排除工具私有配置。不能只靠固定延时或目录时间。编译失败保留手机旧包，等修复保存后继续。产物未变不重复发包。 从上次偏移读取 `DONE  Build complete.`，兼容增量输出和日志轮转。保存和成功信号同轮出现时先处理保存，再关联成功批次。成功后间隔 150 ms 两次采样一致且没有更新的保存或编译时即可发包，不再叠加防抖、心跳周期或固定等待。只改测试不得取消待发包或等待不存在的编译。若复用的编译进程无法提供可靠成功信号，明确报告，不能用时间戳猜测。接管时补查第 4 步以来的编译，刷新期间连续保存只保留最新批次，完成后立即复查。
     - 每个新包在后台实际执行以下流程，不依赖聊天继续，也不调用下方已注释任务。刷新前复核唯一在线设备仍为原 serial、dev 项目和 AppID 未变、「真机调试」窗口的手机型号匹配且连接和服务状态正常。发包前固定批次号和产物指纹，在编译期间提前从该窗口读取基线，发包前校验窗口身份和基线仍有效，变化时重取。记录该窗口 Console 中已有的 `[app] launched` 和 Network 时间基线。禁止用模拟器日志作基线。文件和编译监听始终独立运行，窗口读取、发包和验收串行处理，不阻塞新保存入队。两端代理保存后立即查看共享状态中的批次与待处理指纹，已有进程接管时不得另起命令。
     - 复用原项目，按第 6 步拉起微信（已在前台则保持）。用第 7 步完整自动调试命令异步发起一次刷新，同时每 1 秒检查原手机、独立窗口及新增启动日志，不等命令退出或超时才检查。新会话出现立即进入第 8 步。命令迟到的退出结果不得覆盖验收状态。仅有 `progressSuccess`、手机「已连接」或启动页均不算重载。授权弹窗沿用第 7 步门禁。
     - 若本次发送后原窗口明确显示「服务状态：已结束」，立即重新枚举全部窗口并核对手机。连续两次间隔 1 秒确认原服务已结束、手机仍停启动页、没有新会话或启动进展，且已排除用户主动关闭，直接进入扫码恢复，不等普通超时、不再发自动命令。仅标题可见或窗口暂时消失时按前述辅助功能复查，不能据此判定结束。其它情况持续观察，命令失败或发送后 10 秒无进展先复核，仍有启动进展时按第 7 步继续观察。确认未重载、无在途发送且原会话仍正常时，才允许点击一次原项目窗口工具栏「真机调试」，仅确认该项目结束当前调试并重新开始的提示。
     - 扫码恢复：锁内保留待处理批次，先检查是否已有对应包的有效调试码。仅当已结束的旧窗口挡住操作时关闭该失效窗口。按第 7 步打开原项目的 Android/鸿蒙 二维码真机调试，核实有效期，提示一次并保持可见。暂停发包，保持心跳、编译跟踪和每秒接入检查。扫码后自动读取新窗口并验收制码时的指纹，再补刷其后编译的最新不同包。不得把旧码对应的包记为最新，也不得等待用户再发“继续”。禁止用 Command+R、Shift+Command+R、模拟器编译、手机胶囊「重新进入小程序」、单独「结束调试」或自动预览替代。
     - 按第 8 步读取新会话。核对连接正常、原手机微信前台打开本小程序、新增的 `[app] launched: env=development` 与本次 dev 接口、同一真机会话的 Network 文本。日志清空后按新会话或时间核实启动记录，只有旧日志不能报成功。可观察时再核对本次 UI 或接口变化。仅记录批次、时间、指纹、脱敏摘要及结果。证据不足标为未验证，不因缺少日志反复发包。 分开发送、已验证和待处理状态。只确认实际发出的批次与指纹，不用验收时的新指纹覆盖。刷新中又有编译成功则保留最新待处理批次，结束后立即复查。扫码恢复后先验收当前包，避免重复发送。只有新窗口或新增启动记录及相应新请求可作新会话证据。
     - 设备变化、断连、需要扫码或授权时暂停并记录原因，不换机、不循环弹窗。原会话条件恢复后复核并补刷最新待处理包。区分刷新中的短暂窗口替换与用户主动关闭。确认开发者工具或调试会话已关闭时停止刷新，不擅自重开。同一阻塞连续 3 次无进展停止并报告。
     - 验收后保持监听，用户说「停止自动刷新联调真机」时核对身份后只停止对应刷新进程并释放锁，保留已有编译和调试会话。
  10. 分别报告「真机连接」「后台监听」「真实保存后自动刷新」。列出 serial、时区、复用或重新打开、dev 产物路径、development、自动或扫码接入、手机界面、Console 与 Network 摘要、编译和刷新 PID、状态文件路径、停止方式与最近刷新结果。确认没有阻塞编译错误、没有发行上传、自动预览或提交。域名白名单阻塞或账号不一致时停止并说明，不改平台配置。
     - 记录末次有效保存、编译成功、发起刷新、首次出现新会话或提示扫码、验收完成的时间，分别报告保存到触发、编译成功到触发的耗时和扫码等待。区分「已触发但未验证」「免扫码刷新已验证」「扫码恢复后已验证」。扫码恢复成功不能记为免扫码成功。用下一次真实保存验收编译、发包、手机加载及新日志，不为测试改业务代码。无新保存但进程与心跳已验证时报告「监听已启动，保存后真机刷新待验证」，无需阻塞等待。无法持续运行则明确未启用。扫码成功只证明本次连接，不能宣称自动命令超时已修复或后续一定免扫码。

<!-- - 刷新联调真机：用户说出「刷新联调真机」时执行本条。根据当前已经保存的代码，等 dev 产物编译完成后，让已经连着真机调试的 Android 手机重载这个小程序。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走项目已有的 `pnpm dev` 和微信开发者工具真机调试。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload`、`cli preview`、`cli auto-preview` 和发行上传。禁止把 `cli auto` 当成真机调试。禁止使用 HBuilderX 编译，禁止 `cli publish`，禁止改用 `dist/build/mp-weixin` 或 `unpackage/dist`。禁止新建 npm 或 pnpm 脚本。禁止在标题为「真机调试」的独立调试窗口里按 Command+R，也禁止把项目窗口的「编译」或 Command+R 当成手机已刷新。禁止点击手机胶囊菜单里的「重新进入小程序」。不要只点「结束调试」来刷新。不要提交，不要 push。`pnpm dev` 是长期监听进程，必须放在后台，不要等它退出。
  1. 锁定设备：`adb devices -l` 只接受状态为 `device` 的一台手机。没有手机就停止。多于一台时列出序列号和 model 后停止，不要猜。后续 adb 命令都带 `-s <serial>`。用 `adb shell getprop persist.sys.timezone` 核对是否为 `Asia/Shanghai`。不一致只写入报告，不因此重装微信。
  2. 确认已有真机调试：微信开发者工具里必须已经有标题为「真机调试」的窗口，右侧手机型号与第 1 步这台手机一致，并且连接状态、服务状态都是正常。没有这个窗口，或连接状态不是正常，就停止并说明当前没有可刷新的联调会话，不要改走自动预览，也不要新开第二个项目。
  3. 定位工具：当场查找微信开发者工具，不查找、不启动 HBuilderX。macOS 命令行是 `<安装路径>/Contents/MacOS/cli`，同目录有 `wechatide`；Windows 命令行是 `<安装路径>/cli.bat`。先执行 `cli -h`，确认有 `open` 和 `islogin`。`wechatide` 不在 PATH 时，macOS 直接使用 `<安装路径>/Contents/MacOS/wechatide`，Windows 使用安装目录里的 `wechatide.cmd`。再执行 `wechatide automation_viewport_action -h`。帮助里没有 `--action remote` 就停止。找不到微信开发者工具就停止并报告查找范围，不要擅自安装。`wechatide` 必须在可访问本机桌面的环境执行，不要在沙箱里执行。
  4. 确认 dev 接口：本仓库没有 `apis/index.js`。dev 接口只来自 `env/.env.development` 的 `VITE_API_BASE_URL`，由 `pnpm dev` 打进产物，页面通过 `src/config/env.ts` 读取。读取这两个文件。键缺失就停止。仍是占位域名时只在报告里写明，不要猜真实域名，不要把 production 地址写进 development，不要在源码里写死域名。secret、测试账号、AppSecret 和后台 URL 里的 token 不得写入 Skill、提交说明或回复。
  5. 按当前代码编译：`pnpm dev` 已在项目根监听时不要再开一个。不在就后台启动 `pnpm dev`。项目根是 `/Users/stark/Desktop/work/JD Heals Mini App`，路径含空格，必须加引号。源码新于 `dist/dev/mp-weixin` 时，等该目录完成这次编译。源码不新于该目录时，当前产物就是当前代码，不要空等下一次编译。该目录的 `project.config.json` 必须含有 appid 和 projectname。AppID 以当前 `src/manifest.json` 的 `mp-weixin.appid` 为准，不能是空字符串、`null` 或 `touristappid`。开发者工具必须已经打开这个 dev 目录。尚未打开时执行 `cli open --project "<dev 产物绝对路径>"`。已经打开时不要再开第二个项目。编译失败就停止，不要刷新手机。
  6. 记录刷新前的真机 Console：读取标题为「真机调试」、右侧型号对得上这台手机的窗口里的 Console 文本，记下已有的 `[app] launched` 原文。`wechatide get_simulator_console` 若返回的基础库或设备标识属于模拟器（例如 devtools、iPhone），那不是这台手机的日志，不能当作刷新前基线。
  7. 用当前包重新发起真机调试：开发者工具「设置 -> 安全设置」的服务端口未开启时停止并说明，不要猜端口做 `adb reverse`。`adb -s <serial> shell monkey -p com.tencent.mm -c android.intent.category.LAUNCHER 1` 把微信拉到前台。执行 `wechatide -c Cursor automation_viewport_action --project "<dev 产物绝对路径>" --action remote --auto`。`-c` 使用 `Cursor`。授权弹窗显示的客户端名称不是 Cursor 时停止并报告该名称，不要改名重试。命令返回二维码或需要用户确认时，把二维码或确认提示交给用户，完成前不要反复重试。命令超时或失败时，先看这台手机是否已经重载。已经重载就进入第 8 步。没有重载时，只点击带模拟器的项目窗口工具栏上的「真机调试」。若弹出结束当前调试并重新开始的确认，确认它，因为手机要靠这次重新调试装上当前包。不要在独立的「真机调试」窗口里按 Command+R，也不要在编辑器获得焦点时用 Shift+Command+R。同一错误连续 3 次没有进展就停止并保留命令原文。不要执行 `cli auto-preview` 或 `cli preview`。
  8. 确认手机已按当前包重载：再次读取同一个真机调试窗口的 Console。必须出现一条刷新前没有的 `[app] launched`，并且 `env=development`，接口来自这次 development 编译。控制台被清空后只剩刷新之后产生的那条，也算新的启动日志。刷新前那条原样还在、没有新增，就是手机没重载，不要报成功。再读该窗口 Network 面板文本。`wechatide -c Cursor get_simulator_console --project "<dev 产物绝对路径>" --command "grep -n ."` 和 `wechatide -c Cursor get_simulator_network --project "<dev 产物绝对路径>" --command "grep -n ."` 也各执行一次。结果若仍是模拟器身份，报告里分开写明，不能拿它代替真机窗口。用 `adb -s <serial> exec-out screencap -p` 保存手机前台截图。手机上已经打开 vConsole 时，分别截取它的 Console 面板和 Network 面板。报告里去掉 `accessToken`、`Authorization`、`x-client-secret`、`phoneCode` 和手机号，只保留接口路径、状态和是否拿到登录态。
  9. 验收：`adb exec-out screencap -p` 必须显示微信前台已经打开本小程序，而不是只停在微信聊天列表。真机调试窗口的连接状态仍为正常，Console 有这次刷新新增的 development 启动日志。编译输出没有阻塞运行的红色报错。最终报告写明序列号、时区核对结果、dev 产物路径、这次使用的是 development mode、刷新前与刷新后的 `[app] launched`、Network 摘要，以及没有上传、没有自动预览、没有提交。域名白名单或登录账号不一致时停止并说明，不要改微信公众平台配置。 -->

<!-- - 把当前项目的 `dev` 环境 `release` 包上传到微信公众平台，并按 `src/manifest.json` 的 `versionName` 把这次上传设为体验版，让版本管理页上的体验版二维码对应该版本，供测试人员扫码。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走项目已有的 `pnpm build:dev`（`uni build -p mp-weixin --mode development`：接口使用 development，产物目录是 release 目录 `dist/build/mp-weixin`），再用本机微信开发者工具 `cli upload` 上传该产物，然后在版本管理页把本次上传选为体验版。用户执行本条即授权这一次开发版本上传，以及用本次上传替换当前体验版。`src/manifest.json` 有两个不同的 AppID：顶层 `appid` 是 DCloud 应用标识，`mp-weixin.appid` 是微信小程序 AppID。本仓库用 Vite CLI，不登录 DCloud，不新建 DCloud 应用，不修改顶层 `appid`，顶层 `appid` 为空时保持为空。不授权改 `mp-weixin.appid`、提交审核、发布上线、修改服务器域名、隐私权限或体验成员名单。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli auto-preview` 和 `cli preview` 代替体验版，禁止把 `dist/dev/mp-weixin` 或 `unpackage/dist` 当作上传目录，禁止 HBuilderX `cli publish`，禁止 `--upload true` 或 `--privatekey`。不要提交，不要 push。禁止新建 npm 或 pnpm 脚本。secret、测试账号、AppSecret、上传密钥和页面 URL 里的 token 不得写入 Skill、提交说明或回复。`pnpm build:dev` 必须看到构建成功并且产物 AppID 核对通过，才算编译成功；命令返回本身不等于已经上传。
  1. 定位工具：当场查找微信开发者工具，不查找、不启动 HBuilderX。macOS 命令行是 `<安装路径>/Contents/MacOS/cli`。先执行 `cli -h`，确认有 `upload`；再执行 `cli upload -h`，确认必填 `-v` 和 `-d`。没有这些命令就停止。找不到微信开发者工具就停止并报告查找范围，不要擅自安装。
  2. 确认 dev 接口：本仓库没有 `apis/index.js`。这次 release 包的接口必须来自 `env/.env.development` 的 `VITE_API_BASE_URL`，因为 `pnpm build:dev` 使用 development mode。读取 `env/.env.development` 和 `src/config/env.ts`。键缺失就停止。仍是占位域名时停止并报告，不要用占位域名上传给测试人员，也不要猜真实域名或把 production 地址写进 development。发行编译会把这个值打进产物，必须在编译前核对。不要提交，不要 push。
  3. 核对微信 AppID：读取 `src/manifest.json`。`mp-weixin.appid` 是 `null`、空字符串或 `touristappid` 时，只用 `git show HEAD:src/manifest.json` 里的可用 `mp-weixin.appid` 写回去。仓库还没有提交，或 git 里也没有可用的微信 AppID，就停止，不要新造微信 AppID，不要改顶层 DCloud `appid`。不要打开 HBuilderX 的 manifest 可视化页，不要点「重新获取」。
  4. 编译 dev 环境的 release 产物：在项目根执行 `pnpm build:dev`。项目根路径含空格，必须加引号。不得追加上传参数。产物目录必须是项目根下的 `dist/build/mp-weixin`。禁止改用 `dist/dev/mp-weixin`。编译是否成功只看该目录的 `project.config.json`：`appid` 必须等于 `src/manifest.json` 的 `mp-weixin.appid`，不能是 `touristappid`，并且要有 `projectname`。不符合就不要上传，也不要改写 `src/manifest.json` 来迁就错误产物。
  5. 登录开发者工具：执行 `cli islogin`。未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。开发者工具「设置 -> 安全设置」的服务端口未开启时，只在本机开发者工具里打开该开关后再上传。不要猜端口，不要改微信公众平台配置。
  6. 上传开发版本：只上传第 4 步已经核对通过的 `dist/build/mp-weixin`。版本号只使用当前 `src/manifest.json` 的 `versionName`，不要另造版本号。备注写 `dev环境release，供测试扫码`，并附上东八区的上传时间，便于在同为该版本号的记录里认出这次包。执行 `cli upload --project "<release 产物绝对路径>" -v "<versionName>" -d "<备注>"`。路径含空格，必须加引号。退出码 0 才算上传成功。同一错误连续 3 次没有进展就停止并保留命令原文。上传成功只表示开发版本已更新，体验版二维码要等第 7 步完成后才算更新。
  7. 设为体验版：上传成功后，在已经登录的浏览器打开微信公众平台「管理 -> 版本管理」页，页面路径是 `https://mp.weixin.qq.com/wxamp/wacodepage/getcodepage`，并重新加载一次。不要把聊天记录、Skill 或旧链接里的 `token` 写进命令、Skill 或回复。页面跳到登录时停止并请用户登录；上传结果和页面结果分开报告。在开发版本列表里只选择版本号等于本次 `versionName` 且备注等于本次备注的那一条。同版本号有多条时，禁止改选其他开发者或其他备注的记录。这一条上的「选为体验版本」在「提交审核」旁边的下拉箭头里，先点该箭头，再点「选为体验版本」。弹出「体验版设置」并写明当前已有其他体验版时，页面路径留空，点「切换体验版」。随后出现带有效期的体验版二维码对话框，表示这次切换已经提交。重新加载版本管理页，确认带本次备注的那一条显示为体验版，另一条相同版本号不再是体验版。不要点击提交审核、删除、提交发布或发布。当前账号没有该操作权限时停止并报告，不要改成员权限。
  8. 验收：release 产物路径是项目根下的 `dist/build/mp-weixin`，其中 `project.config.json` 的 appid 等于 `src/manifest.json` 的 `mp-weixin.appid` 且不是 `touristappid`，`cli upload` 退出码为 0。重新加载后的版本管理页里，体验版是本次 `versionName` 加本次备注的那一条。测试人员扫的是该页体验版二维码；这个码指向当前体验版，设为体验版后打开的就是这次包。开发版本二维码和开发者工具预览二维码不能当作体验版二维码。最终报告写明 release 产物路径、这次使用的是 `pnpm build:dev` 因而接口处于 development、`versionName`、备注、上传结果、体验版是否已替换，以及没有提交审核、没有发布上线、没有提交 git、没有改顶层 DCloud `appid`。页面未登录或没有权限完成设为体验版时，明确写成体验版未更新。 -->

<!-- - 改动后刷新真机UI: 页面、组件、文案或接口代码已经改动并保存后，把最新 dev 产物再自动预览到当前 adb 已连接的 Android 真机，让手机微信前台打开的小程序显示最新 UI。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本条不重装微信开发者工具，不切换 `env/.env.development` 与 `env/.env.production`，不重新导入项目，不启动真机调试，不提交，不 push。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload` 和发行上传，禁止使用 HBuilderX，禁止改用 `dist/build/mp-weixin` 或 `unpackage/dist`。禁止新建 npm 或 pnpm 脚本。
  1. 锁定设备：`adb devices -l` 只接受状态为 `device` 的一台手机。没有手机就停止。多于一台时列出序列号和 model 后停止，不要猜。后续 adb 命令都带 `-s <serial>`。用 `adb shell getprop persist.sys.timezone` 核对是否为 `Asia/Shanghai`。不一致只写入报告，不因此重装微信。
  2. 确认产物：dev 产物目录必须是项目根下的 `dist/dev/mp-weixin`，且其中 `project.config.json` 含有 appid 和 projectname。AppID 以当前 `src/manifest.json` 的 `mp-weixin.appid` 为准，不能是空字符串或 `touristappid`。`pnpm dev` 监听还在、微信开发者工具已经打开该 dev 目录，并且这次只改了 `src/pages/`、`src/components/`、`src/api/`、`src/http/`、`src/store/`、`src/utils/`、`src/styles/` 时，走快路径。快路径不关闭微信、不重装微信、不重新导入项目。等该目录新于上次自动预览后再推送。监听不在、开发者工具没有打开该 dev 目录，或改动涉及 `src/manifest.json`、`pages.config.ts`、`env/`、`vite.config.ts`、新增静态资源时，在项目根后台执行 `pnpm dev`，等该目录更新后执行 `cli open --project "<dev 产物绝对路径>"`。项目路径含空格，必须加引号。该 dev 目录已经打开时，不要再开第二个项目。
  3. 准备手机微信：`adb shell monkey -p com.tencent.mm -c android.intent.category.LAUNCHER 1` 把微信拉到前台。自动预览要求手机微信与开发者工具是同一个登录账号，并且手机在线。`cli islogin` 未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。开发者工具「设置 -> 安全设置」的服务端口未开启时停止并说明这个设置，不要猜端口做 `adb reverse`。
  4. 推到真机：执行 `cli auto-preview --project "<dev 产物绝对路径>" --auto-preview-type mobile`。退出码 0 才算推送成功。同一错误连续 3 次没有进展就停止并保留命令原文。微信开发者工具的代码热重载只更新模拟器。真机要看到最新 UI，必须等这次自动预览成功。用户本轮没有另行要求断点时，不要启动真机调试。
  5. 验收：`adb exec-out screencap -p` 必须显示微信前台已经打开本小程序的最新界面，而不是只停在微信聊天列表或仍停留在改动前的旧界面。`cli auto-preview` 退出码为 0。编译输出没有阻塞运行的红色报错。最终报告写明序列号、时区核对结果、走的是快路径还是重新打开、dev 产物路径、自动预览结果，以及没有上传、没有提交。域名白名单或登录账号不一致时停止并说明，不要改微信公众平台配置。 -->
