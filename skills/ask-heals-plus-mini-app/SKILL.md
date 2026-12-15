---
name: ask-heals-plus-mini-app
description: >-
  Heals 患者微信小程序私有恢复与专项路由入口。仅在用户显式使用
  /ask-heals-plus-mini-app 或 @ask-heals-plus-mini-app，或明确要求继续受保护待办、
  恢复跨会话状态时使用。每个新 chat 先调用本入口；随后强制读取 Codex 对口 Skill 同目录 AGENTS.md 作为共享仓库规则。
  不用于 ask-heals-app-rn。
---

# ask-heals-plus-mini-app（Cursor）

## 调用策略

- 激活本 Skill 后，先完整读取本 `SKILL.md`，再立即完整读取 `$HOME/.codex/skills/heals-plus-mini-app/AGENTS.md`（Windows：`%USERPROFILE%\.codex\skills\heals-plus-mini-app\AGENTS.md`）；读取失败时停止项目实现并报告精确路径，不得跳过。
- 每个新 chat 先显式调用本入口，再从共享 `AGENTS.md` 与当前源码开始普通实现、排障、审查和测试；项目根不维护第二份 `AGENTS.md`。
- 本 chat 首次激活时，在主任务前执行共享 `AGENTS.md` 的 “First-chat structural drift gate”；发现重大冲突时立即完整读取并执行 macOS `$HOME/.cursor/skills/init-project/SKILL.md` / Windows `%USERPROFILE%\.cursor\skills\init-project\SKILL.md`，刷新后重新读取共享 `AGENTS.md` 并继续原任务，不要求用户再次输入 `/init-project`。
- 本 Skill 只处理私有恢复状态、受保护待办、专项路由和外部构建/发布上下文。
- 用户给出具体任务时，该任务优先；只有仅调用入口或明确要求“继续”时，才解析未注释待办。

## 路径与事实源

- 项目根：macOS `/Users/stark/Desktop/work/Heals Plus Mini App`。Windows 路径尚未登记，不得猜测。远程仓库 `healshealthcare/patient-wechat-mini-app`。
- Cursor 入口：Windows `%USERPROFILE%\.cursor\skills\ask-heals-plus-mini-app\SKILL.md`；macOS `/Users/<你的用户名>/.cursor/skills/ask-heals-plus-mini-app/SKILL.md`。
- Codex 对照入口：Windows `%USERPROFILE%\.codex\skills\heals-plus-mini-app\SKILL.md`；macOS `/Users/<你的用户名>/.codex/skills/heals-plus-mini-app/SKILL.md`。
- 页面、组件、接口、文案和条件编译：以当前 `pages/`、`packageB/`、`components/`、`apis/`、`locale/`、`utils/` 为准。
- 稳定工程约束只维护在 Codex 对口目录的 `AGENTS.md`；不创建仓库根 `AGENTS.md` 或 `.cursor/rules/project-context.mdc`。
- 技术栈、路由、平台和语言：以 `manifest.json`、`pages.json`、`main.js`、`utils/lang.js` 为准。`package.json` 只有依赖、没有 scripts，不得据此发明 npm 构建或测试命令。
- 当前任务、外部状态和最小下一步：以用户本轮消息、受保护的“当前活跃需求”和实时证据为准，不在入口正文复制状态流水。
- `README.md` 含微信密钥和测试账号。只按任务读取相关段落，不复述或新增 AppSecret、client secret、token、密码和测试账号明文。

发生冲突时，当前源码、Git、HBuilderX 编译结果和微信开发者工具真实预览优先于历史摘要；产品范围、医疗合规和外部 contract 以负责人最新确认优先。本仓库不是 `heals-app-rn`。

## 与 Codex 入口对齐

- 两份入口分别维护，但事实源优先级、最小读取顺序、上下文门禁、授权边界、实施流程和输出约定保持一致。
- 在 Cursor 的 Codex 插件中输入 `/heals-plus-mini-app`，应与 Cursor 输入框中执行 `/ask-heals-plus-mini-app` 对同一明确任务达到相同推进效果。
- 两份“当前活跃需求”由用户分别维护，不自动同步或改写；用户本轮明确任务始终优先。

## 启用与最小读取顺序

1. 完整读取本 `SKILL.md`；已在当前 chat 实际加载且未变化的文件不重复读取。
2. 确认 Codex 对口 Skill 同目录 `AGENTS.md` 已读取，再按任务读取相关 `.cursor/rules/*`；不要读取或创建 `project-context.mdc`。
3. 读取任务直接相关的页面、组件、接口和文案；需要平台、路由或语言事实时，再读取 `manifest.json`、`pages.json`、`main.js`、`utils/lang.js` 和 `README.md` 中实际存在者。
4. 普通实现、排障和审查不默认读取 Codex 对照入口；仅在用户调用 `/heals-plus-mini-app`、两份入口需要对齐，或任务事实只存在于对照入口时读取。
5. 用户只有入口口令而没有新任务时，执行本文件“当前活跃需求”中第一个未注释且可行动的事项；已有明确新任务时，不自动展开无关活跃项。
6. 路由到其它 Skill、ask、command 或 `bmad-*` 前，先完整读取对应 `SKILL.md` 及其明确要求的 `workflow.md`、`checklist.md`、`reference.md`。
7. 当前任务涉及 Markdown 图片引用时，先按引用文件同目录精确读取全部相关图片；读取失败后再搜索，不得用文字摘要代替图片事实。

不要默认通读仓库、全部 README 或另一客户端入口，也不要把历史摘要当成已加载的当前事实。

## 实施工作流

1. 确认实际工作区、Git 分支、工作树和任务授权边界；保留用户已有改动，不扩大到无关重构、提交、push、上传微信平台或外部系统写操作。
2. 按实现、排障、API、i18n、页面路由、分包、微信开发者工具预览、审查或设计还原分类，只读取能决定下一步的高价值文件。
3. 代码任务依次完成真实业务实现、同项目内可做的验证；确认无需继续改代码后，再更新项目文档或项目外入口资料。
4. API contract 可由真实请求观察到时，先读取实际请求与响应；受登录、权限或域名白名单阻塞后，再查 `apis/` 源码。
5. Figma URL、节点或设计还原任务必须先通过 Figma MCP 读取节点事实；截图只能作为补充验证，并映射到现有 Vue 组件和样式。
6. 开发阶段优先单页面、单流程验证。未运行的 HBuilderX 编译、微信开发者工具预览或上传必须明确说明。
7. 不因普通代码改动更新本 Skill；只有入口、事实源、跨客户端对齐、长期门禁或受保护活跃需求由用户授权变更时才更新。

## 项目工程约束

- uni-app、Vue 3、`mp-weixin`、路由和语言的精确值以当前仓库和共享 `AGENTS.md` 为准。
- 请求复用 `apis/base.js` 与 `apis/index.js`。新页面先登记到 `pages.json`：主包在 `pages/`，分包根是 `packageB`。
- `main.js` 全局注册 `h-custom-nav`、`h-tabbar`、`h-empty`。能复用 `components/` 或 `uni_modules/` 时不新增依赖。
- 新增用户可见文案必须写入 `locale/en.json`、`locale/zh-Hans.json`、`locale/zh-Hant.json`。`utils/lang.js` 加载这三份，存储键为 `Accept_Language`，默认 `zh-Hans`。`manifest.json` 的 `locale` 与 `fallbackLocale` 均为 `zh-Hans`。不要套用 `heals-app-rn` 的语言清单或英文兜底规则。
- 微信专用逻辑使用现有条件编译。`manifest.json` 里其它小程序块不是当前产品目标。
- 医疗健康文案避免确诊式、保证疗效式或替代医生建议式表达。
- 非必要不新增依赖；不写入或输出 AppSecret、client secret、token、密码、私钥和生产密钥。

## 用户已有日志保护硬门禁

- 当前源码中的 `console.log`、`console.info`、`console.warn`、`console.error`、自定义 logger、debugger、trace 和诊断 Hook 均视为用户已有代码。除非用户在本轮明确要求删除、注释、降级、脱敏、替换或重构某一条具体日志，否则必须逐条保留；“解决警告或报错”、预览检查、日志清洁、安全/隐私诊断、lint 或测试失败都不构成修改日志的授权。
- 日志记录到 warning/error 时优先修复实际根因，不得通过删除、屏蔽、改写或降低日志级别制造“无错误”结果。若根因属于外部服务、账号、微信配置、依赖或环境，只报告边界和必要下一步，保留原日志。
- 发现日志可能包含敏感数据、输出过多、影响性能或与现有测试冲突时，只收集最小必要证据且不在回复复述敏感值；报告精确文件/行、风险和可选方案并等待用户授权。不得自行修改源码或测试来消除该日志，也不得以历史改动、记忆、测试断言、lint、code review 或前一代理行为推定授权。
- 用户明确授权日志改动后，只修改点名范围；收尾时单独复核 `console.*`、logger、debugger、trace 和诊断 Hook 的 diff，并逐项报告实际变化及原因。

## 运行、发布与外部系统门禁

- 微信小程序任务先确认目标是 `mp-weixin`。本地阅读源码、HBuilderX 编译、微信开发者工具预览、上传和正式发布是分开的证据，不能互相替代。
- 上传微信平台、修改 AppID、服务器域名或隐私权限必须单独授权。未授权时不上传、不改平台配置。
- Git/release 任务：先检查远端 refs、完整拓扑、工作树、提交差异和最终树；“方向看起来安全”或只询问是否应合并，不等于授权 merge、删分支、push 或发布。
- 不把 `heals-app-rn` 的 Metro、Gradle、Xcode、TestFlight 或 Android 真机流程用到本仓库。

## 文档维护规则

- 若本次任务改变稳定架构、命令工作流或仓库边界，在代码与定向验证稳定后自动最小更新 Codex 对口目录 `AGENTS.md`；否则不全仓扫描。外部合并造成的大规模变化使用 `/init-project` 刷新。
- `README.md` 可能含密钥。不把密钥、测试账号、字段清单、单次分支/commit、构建结果或聊天流水写入入口 Skill 或 README。
- 本仓库目前没有 `README_stark.md`。不要为单次任务新建它。
- 有新的可复用事实时，先完成项目代码和验证，再更新现有对应章节；直接修正过期内容并去重，不按日期追加。
- “当前活跃需求（不要修改这部分的子内容）”由用户维护；除非用户明确授权，否则保持其子内容原文。
- 最终回复默认只报告产出、验证、风险和必要下一步；仅在用户要求、审查/排障、上下文缺失或慢任务复盘时列出关键加载文件。

## 输出与边界

- 对用户使用简体中文；代码与代码注释使用英文；引用真实文件时给出路径和必要行号。
- 诚实区分已验证、部分验证、外部阻塞和未执行；不把源码阅读写成微信开发者工具预览通过，也不把预览写成已发布。
- 不把医学建议写成确诊或处方替代，不混入其它项目假设，不创建无关文档或脚本。

## 当前活跃需求(不要修改这部分的子内容)
<!-- - 解决当前正在 打开的 `微信开发者工具` 里的 模拟器里的 正在打开的 图1 页面的以下问题(结合 微信开发者工具 里的 Console里的 日志 和 /Users/stark/Desktop/work/RN/heals-app-rn 项目的 1.2.5 分支 ; 如果是小程序前端问题直接修正, 如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员)  :  为什么 登录失败  -->

<!-- - 我现在准备重新走一遍 微信开发者工具 里的 模拟器里所在的当前页面的操作流程 , 你准备根据代码逻辑和页面截图实时监听 我的实际操作 ,同时根据 API 返回的日志和其它逻辑日志来判断 我操作后的逻辑是否正确,以及页面实时显示的 UI数据 是否正确, 也就是我在页面上操作的每一步,你都要监听相关的 API 日志 和 执行的代码逻辑 等是否都正确, 并且根据操作前 页面的状态 来判断 操作后的代码执行逻辑是否正确以及页面的显示状态是否正确; 不要遗漏最新的 API 日志; 如果是小程序前端问题直接修正 ; 如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员; 你准备好了告诉我,我再开始操作  -->

<!-- - 你重新走一遍 微信开发者工具 里的 模拟器里所在的当前页面的以下操作流程 (备注: 你根据代码逻辑和页面截图实时监听 实际操作 ,同时根据 API 返回的日志和其它逻辑日志来判断 你操作后的逻辑是否正确,以及页面实时显示的 UI数据 是否正确, 也就是你在页面上操作的每一步,你都要监听相关的 API 日志 和 执行的代码逻辑 等是否都正确, 并且根据操作前 页面的状态 来判断 操作后的代码执行逻辑是否正确以及页面的显示状态是否正确; 不要遗漏最新的 API 日志; 如果是小程序前端问题直接修正 ; 如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员; 你准备好了后直接开始操作) :
  1: 
  2:  
-->

<!-- - 我现在准备重新走一遍 已连接的 真机所在的当前页面的操作流程 , 你准备根据代码逻辑和adb截图(IOS时你自己判断怎么截图真机显示的页面)实时监听 我的实际操作 ,同时根据 API 返回的日志和其它逻辑日志来判断 我操作后的逻辑是否正确,以及真机页面实时显示的 UI数据 是否正确, 也就是我在页面上操作的每一步,你都要监听相关的 API 日志 和 执行的代码逻辑 等是否都正确, 并且根据操作前 页面的状态 来判断 操作后的代码执行逻辑是否正确以及页面的显示状态是否正确; 不要遗漏最新的 API 日志; 如果是小程序前端问题直接修正 ;如果是 API 问题, 你把 API 请求的 url+header+参数, 以及返回的数据 等 完整信息 给我, 我反馈给 后端开发人员; 你准备好了告诉我,我再开始操作 -->

- 把当前项目的 `dev` 环境 `debug` 包运行到当前 Mac 系统已安装的`微信开发者工具`里，直到开发者工具模拟器前台打开的是这个小程序，并且之后只改页面、组件、文案或接口代码时，模拟器能在 dev 产物更新后重新编译刷新。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走 HBuilderX 的微信小程序 dev 编译，并让微信开发者工具打开 dev 产物。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload`、`cli auto-preview` 和发行上传。本任务不连接 Android 真机，不要求手机微信前台，禁止改用 `unpackage/dist/build/mp-weixin`。
  1. 定位工具：当场查找 HBuilderX 和微信开发者工具。macOS 命令行是 `<安装路径>/Contents/MacOS/cli`。微信开发者工具先执行 `cli -h`，确认有 `open`。没有 `open` 就停止。本仓库 `package.json` 没有小程序脚本，禁止新建 npm 脚本代替 HBuilderX。找不到这两个应用就停止并报告查找范围，不要擅自安装。
  2. 切到 dev 接口：读取 `apis/index.js`。生效值如果是注释里标成 prod 的域名，把 `origin`、`hpOrigin`、`passportOrigin` 改成同一文件注释里标成 dev 的地址，并把请求头里的 `x-client-secret` 改成注释里标成 dev 的值。prod 值留在注释里。已经是 dev 注释值就不要再改。secret、测试账号和 AppSecret 不得写入 Skill、提交说明或回复。只改这些赋值，保留工作区里已有的其它改动。不要提交，不要 push。
  3. 编译 debug 产物：用 HBuilderX「运行到小程序模拟器 -> 微信开发者工具」编译。产物目录必须是项目根下的 `unpackage/dist/dev/mp-weixin`。禁止改用 `unpackage/dist/build/mp-weixin`。该目录的 `project.config.json` 必须含有 appid 和 projectname。AppID 以当前 `manifest.json` 的 `mp-weixin.appid` 为准。
  4. 打开开发者工具：微信开发者工具必须打开上述 dev 目录。已经打开该目录时，不要再开第二个项目。尚未打开时执行 `cli open --project "<dev 产物绝对路径>"`。项目路径含空格，必须加引号。HBuilderX 这次运行已经让开发者工具打开该目录时，不要重复 open。开发者工具「设置 -> 安全设置」的服务端口未开启时，只在本机开发者工具里打开该开关后再执行 `cli open`。不要猜端口，不要做 `adb reverse`，不要改微信公众平台配置。
  5. 选择快路径或重新打开：开发者工具已经打开上述 dev 目录、HBuilderX 运行会话还在，并且这次只改了 `pages/`、`packageB/`、`components/`、`locale/`、`utils/`、`apis/`、`styles/` 时，走快路径。快路径不关闭微信开发者工具、不重新导入项目。等 dev 产物新于上次编译后，让开发者工具重新编译当前项目。`manifest.json`、`pages.json`、新增静态资源，或开发者工具没有打开 dev 目录时，重新编译并在需要时执行 `cli open --project "<dev 产物绝对路径>"`。
  6. 代码更新后的刷新：保存源码后，HBuilderX 会更新 `unpackage/dist/dev/mp-weixin`。产物变新就让微信开发者工具重新编译该 dev 目录。这是本任务在 Mac 模拟器上看到最新 UI 的路径。代码热重载只更新当前已打开的开发者工具模拟器，不能把它当成手机已经更新。用户本轮没有另行要求断点或真机时，不要启动真机调试，不要执行 `cli auto-preview`。
  7. 验收：微信开发者工具当前打开的项目路径是项目根下的 `unpackage/dist/dev/mp-weixin`，模拟器已经展示本小程序页面，而不是空白项目或 `unpackage/dist/build/mp-weixin`。HBuilderX 和控制台没有阻塞运行的红色报错。最终报告写明走的是快路径还是重新打开、dev 产物路径、`apis/index.js` 哪些常量处于 dev、开发者工具打开结果，以及没有上传、没有自动预览到手机、没有提交。编译失败或开发者工具未登录导致项目打不开时停止并说明，不要改微信公众平台配置。

<!-- - 把当前项目的 dev 环境 debug 包用真机调试运行到当前 adb 已连接的 Android 真机上，直到手机微信前台打开的是这个小程序，并且已经读到这次真机会话的 Console 与 Network 文本。之后只改页面、组件、文案或接口代码时，重新走真机调试，让手机打开最新包，并再次读到更新后的 Console 与 Network。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。真机时区按东八区核对。本任务只走 HBuilderX 的微信小程序 dev 编译和微信开发者工具真机调试。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload`、`cli preview`、`cli auto-preview` 和发行上传。禁止把 `cli auto` 当成真机调试。禁止 `cli publish`，禁止改用 `unpackage/dist/build/mp-weixin`。本仓库 `package.json` 没有小程序脚本，禁止新建 npm 或 pnpm 脚本。HBuilderX 的 `cli launch mp-weixin` 是长期运行会话，必须放在后台，不要等它退出，也不要把它停掉。
  1. 锁定设备：`adb devices -l` 只接受状态为 `device` 的一台手机。没有手机就停止。多于一台时列出序列号和 model 后停止，不要猜。后续 adb 命令都带 `-s <serial>`。用 `adb shell getprop persist.sys.timezone` 核对是否为 `Asia/Shanghai`。不一致只写入报告，不因此重装微信。
  2. 定位工具：当场查找 HBuilderX 和微信开发者工具。两个应用的命令行都叫 `cli`，后续命令必须使用各自安装目录里的绝对路径，不能混用。macOS 都是 `<安装路径>/Contents/MacOS/cli`，微信开发者工具同目录还有 `wechatide`。Windows 上 HBuilderX 与微信开发者工具都是 `<安装路径>/cli.bat`；`wechatide` 不在 PATH 时使用安装目录里的 `wechatide.cmd`，不要为此重新下载开发者工具，也不要猜盘符。先执行微信开发者工具的 `cli -h`，确认有 `open` 和 `islogin`。再执行 `wechatide automation_viewport_action -h`、`wechatide get_simulator_console -h` 和 `wechatide get_simulator_network -h`。帮助里没有 `--action remote`、`get_simulator_console` 或 `get_simulator_network` 就停止。再执行 HBuilderX 的 `cli launch mp-weixin --help`，确认有 `launch mp-weixin`。找不到这两个应用就停止并报告查找范围，不要擅自安装。`wechatide` 必须在可访问本机桌面的环境执行，不要在沙箱里执行。
  3. 切到 dev 接口：读取 `apis/index.js`。生效值如果是注释里标成 prod 的域名，把 `origin`、`hpOrigin`、`passportOrigin` 改成同一文件注释里标成 dev 的地址，并把请求头里的 `x-client-secret` 改成注释里标成 dev 的值。prod 值留在注释里。已经是 dev 注释值就不要再改。secret、测试账号和 AppSecret 不得写入 Skill、提交说明或回复。只改这些赋值，保留工作区里已有的其它改动。不要提交，不要 push。
  4. 编译 debug 产物：HBuilderX 未打开时先执行 HBuilderX 的 `cli open`，等到后续 CLI 能返回后再继续。运行会话不在时执行 `cli launch mp-weixin --project "<项目根绝对路径>"`，放到后台。这就是「运行到小程序模拟器 -> 微信开发者工具」。看到「编译成功」或 `ready` 后继续，不要等该进程退出。运行会话已经在时，不要再启动第二个 launch。项目路径含空格，必须加引号。产物目录必须是项目根下的 `unpackage/dist/dev/mp-weixin`。禁止改用 `unpackage/dist/build/mp-weixin`。微信开发者工具打开这个 dev 目录；该目录的 `project.config.json` 必须含有 appid 和 projectname。AppID 以当前 `manifest.json` 的 `mp-weixin.appid` 为准，不能是 `touristappid`。已经打开该目录时，不要再开第二个项目。
  5. 选择快路径或重新打开：HBuilderX 运行会话还在、开发者工具已经打开上述 dev 目录，并且这次只改了 `pages/`、`packageB/`、`components/`、`locale/`、`utils/`、`apis/`、`styles/` 时，走快路径。快路径不关闭微信、不重装微信、不重新导入项目。等 dev 产物新于上次真机调试后，直接做第 7 步和第 8 步。改动涉及 `manifest.json`、`pages.json`、新增静态资源，或开发者工具没有打开 dev 目录时，等 HBuilderX 重新编译后，需要时执行微信开发者工具的 `cli open --project "<dev 产物绝对路径>"`。项目路径含空格，必须加引号。该目录已经打开时，不要再开第二个项目。
  6. 准备手机微信：`adb shell monkey -p com.tencent.mm -c android.intent.category.LAUNCHER 1` 把微信拉到前台。真机调试要求手机微信与开发者工具是同一个登录账号，并且手机在线。adb 负责锁定设备、拉起微信和截取手机画面，不负责传输小程序代码。微信开发者工具的 `cli islogin` 未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。
  7. 启动真机调试：开发者工具「设置 -> 安全设置」必须已开启服务端口。未开启时停止并说明这个设置，不要猜端口做 `adb reverse`。执行 `wechatide -c Cursor automation_viewport_action --project "<dev 产物绝对路径>" --action remote --auto`。`-c` 使用 `Cursor`。授权弹窗显示的客户端名称不是 Cursor 时停止并报告该名称，不要改名重试。`--auto` 表示自动真机调试。命令返回二维码或需要用户确认时，把二维码或确认提示交给用户，完成前不要反复重试。同一错误连续 3 次没有进展就停止并保留命令原文。不要执行 `cli auto-preview` 或 `cli preview`。`cli auto` 只开启自动化端口，不能代替这一步。自动预览不会挂上这次真机会话的 Console 与 Network。
  8. 读取真机日志：真机调试会话连上之后，先读日志正文，再看手机画面。执行 `wechatide -c Cursor get_simulator_console --project "<dev 产物绝对路径>" --command "grep -n ."` 和 `wechatide -c Cursor get_simulator_network --project "<dev 产物绝对路径>" --command "grep -n ."`。这两条命令返回 Console 与 Network 的文本。返回空字符串只表示这次 grep 没有命中；先确认真机调试已经连上，再各读一次。仍然为空就写明对应缓冲区为空。再用 `adb -s <serial> exec-out screencap -p` 保存手机前台截图。手机上已经打开 vConsole 时，分别截取它的 Console 面板和 Network 面板。开发者工具的真机调试窗口已经打开时，读取该窗口里的 Console 和 Network 面板文本。页面截图、微信聊天列表截图，以及真机调试连上之前的模拟器日志，都不能代替这次真机会话的 Console 与 Network。报告里去掉 `accessToken`、`Authorization`、`x-client-secret`、`phoneCode` 和手机号，只保留接口路径、状态和是否拿到登录态。
  9. 代码更新后的刷新：保存上述源码后，正在运行的 HBuilderX 会话会更新 `unpackage/dist/dev/mp-weixin`。当前真机调试会话不会随保存自动更新。产物变新后重新执行第 7 步和第 8 步。不要改用 `cli auto-preview`。
  10. 验收：`adb exec-out screencap -p` 必须显示微信前台已经打开本小程序，而不是只停在微信聊天列表。第 8 步已经拿到这次真机会话的 Console 文本和 Network 文本。HBuilderX 和控制台没有阻塞运行的红色报错。最终报告写明序列号、时区核对结果、走的是快路径还是重新打开、dev 产物路径、`apis/index.js` 哪些常量处于 dev、真机调试结果、Console 与 Network 摘要，以及没有上传、没有自动预览、没有提交。域名白名单或登录账号不一致时停止并说明，不要改微信公众平台配置。 -->

<!-- - 把当前项目的 `dev` 环境 `release` 包上传到微信公众平台，并按 `manifest.json` 的 `versionName` 把这次上传设为体验版，让版本管理页上的体验版二维码对应该版本，供测试人员扫码。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走 HBuilderX 的微信小程序发行编译，再用本机微信开发者工具 `cli upload` 上传发行产物，然后在版本管理页把本次上传选为体验版。用户执行本条即授权这一次开发版本上传，以及用本次上传替换当前体验版。`manifest.json` 有两个不同的 AppID：顶层 `appid` 是 DCloud 应用标识，`mp-weixin.appid` 是微信小程序 AppID。当前登录的 DCloud 账号不拥有顶层 `appid` 时，允许只替换这个 DCloud 标识。不授权改 `mp-weixin.appid`、提交审核、发布上线、修改服务器域名、隐私权限或体验成员名单。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli auto-preview` 和 `cli preview` 代替体验版，禁止把 `unpackage/dist/dev/mp-weixin` 当作上传目录，禁止 `cli publish` 带 `--upload true` 或 `--privatekey`。不要提交，不要 push。secret、测试账号、AppSecret、上传密钥和页面 URL 里的 token 不得写入 Skill、提交说明或回复。`cli publish` 退出码 0 只表示命令返回，不表示编译成功，更不表示已经上传。
  1. 定位工具：当场查找 HBuilderX 和微信开发者工具。macOS 命令行都是 `<安装路径>/Contents/MacOS/cli`。先执行 HBuilderX 的 `cli open`，等到 `cli user info` 能返回后再继续。`cli user info` 必须打出登录邮箱；只有 `0:user info:OK` 而没有邮箱，就是未登录。再执行 `cli publish mp-weixin --help`，确认有 `publish mp-weixin` 且 `--upload` 默认 false。微信开发者工具先执行 `cli -h`，确认有 `upload`；再执行 `cli upload -h`，确认必填 `-v` 和 `-d`。没有这些命令就停止。本仓库 `package.json` 没有小程序脚本，禁止新建 npm 脚本代替 HBuilderX。找不到这两个应用就停止并报告查找范围，不要擅自安装。
  2. 切到 dev 接口：读取 `apis/index.js`，并搜索项目里其它带 dev/prod 注释的生效赋值。生效值如果是注释里标成 prod 的域名或密钥，改成同一处注释里标成 dev 的值。prod 值留在注释里。已经是 dev 注释值就不要再改。至少包括 `origin`、`hpOrigin`、`passportOrigin`、`activateUrl`、`patientGatewayOrigin`，以及 `newPhoneLogin`、`newOTPLogin`、`sendHPOtp` 请求头里的 `x-client-secret`。`newOTPLogin` 旁边没有单独的 dev 注释时，使用本文件其它登录请求头注释里标成 dev 的 `x-client-secret`。`x-client-id` 的 dev 与 prod 注释值相同，保持不变。`utils/payment.js` 的 `paymenthost`、`utils/consult-pass.js` 的 `PAYMENT_HOST`、`packageB/pages/transaction/detail.vue` 的支付地址、`packageB/pages/consultation/chat.vue` 的视像地址和 `utils/index.js` 的静态资源地址没有成对的 dev/prod 注释，不要自行发明域名，在报告里写明它们仍是原值。secret、测试账号和 AppSecret 不得写入 Skill、提交说明或回复。只改这些赋值，保留工作区里已有的其它改动。发行编译会把这些值打进产物，必须在编译前完成。不要提交，不要 push。
  3. 核对两个 AppID：发行前读取 `manifest.json`。`mp-weixin.appid` 是 `null`、空字符串或 `touristappid` 时，用 `git show HEAD:manifest.json` 里的 `mp-weixin.appid` 写回去。git 里也没有可用的微信 AppID 就停止，不要新造一个微信 AppID。先关闭 HBuilderX 里打开的 `manifest.json` 可视化页。这个页面开着时，发行会把 `mp-weixin.appid` 保存成 `null`。不要点可视化页的「重新获取」；项目名称不变时它会停在「获取中」，不会分配新的 DCloud AppID。
  4. 编译 release 产物：先把 `manifest.json` 复制一份临时备份。macOS 上执行 `chflags uchg` 锁住 `manifest.json`，再执行 `cli publish mp-weixin --project "<项目根绝对路径>"`，结束后立刻 `chflags nouchg`。项目路径含空格，必须加引号。不得追加 `--upload`、`--privatekey`、`--subPackage`。产物目录必须是项目根下的 `unpackage/dist/build/mp-weixin`。禁止改用 `unpackage/dist/dev/mp-weixin`。发行输出含「此功能需要先登录」时，请用户登录 HBuilderX 后再从本步继续，不要把退出码 0 当成编译成功。输出含「尚未绑定手机号」时，打开 `https://dev.dcloud.net.cn/pages/user/info`，请用户完成手机号验证；页面显示手机已验证后再从本步继续。输出含「appid 不存在」或「请在 manifest.json 中重新获取」时，到 `https://dev.dcloud.net.cn/pages/app/list` 核对「我的应用」和「参与协作应用」。当前顶层 `appid` 不在这两个列表里，就用当前登录账号新建一个应用类型为 uni-app 的应用，名称用 `manifest.json` 的 `name`，只把顶层 `appid` 换成新建应用返回的 `__UNI__` 标识，然后重新锁文件并再发行一次。不要改 `mp-weixin.appid`。编译是否成功只看产物里的 `project.config.json`：`appid` 必须等于 `manifest.json` 的 `mp-weixin.appid`，不能是 `touristappid`，并且要有 `projectname`。不符合就从临时备份恢复 `manifest.json`，不要上传。发行输出里的「请在微信小程序开发者工具中点击上传」不是本任务的上传。
  5. 登录开发者工具：执行 `cli islogin`。未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。开发者工具「设置 -> 安全设置」的服务端口未开启时，只在本机开发者工具里打开该开关后再上传。不要猜端口，不要改微信公众平台配置。
  6. 上传开发版本：只上传第 4 步已经核对通过的 release 产物。版本号只使用当前 `manifest.json` 的 `versionName`，不要另造版本号。备注写 `dev环境release，供测试扫码`，并附上东八区的上传时间，便于在同为该版本号的记录里认出这次包。执行 `cli upload --project "<release 产物绝对路径>" -v "<versionName>" -d "<备注>"`。项目路径含空格，必须加引号。退出码 0 才算上传成功。同一错误连续 3 次没有进展就停止并保留命令原文。上传成功只表示开发版本已更新，体验版二维码要等第 7 步完成后才算更新。
  7. 设为体验版：上传成功后，在已经登录的浏览器打开微信公众平台「管理 -> 版本管理」页，页面路径是 `https://mp.weixin.qq.com/wxamp/wacodepage/getcodepage`，并重新加载一次。不要把聊天记录或旧链接里的 `token` 写进命令、Skill 或回复。页面跳到登录时停止并请用户登录；上传结果和页面结果分开报告。在开发版本列表里只选择版本号等于本次 `versionName` 且备注等于本次备注的那一条。同版本号有多条时，禁止改选其他开发者或其他备注的记录。这一条上的「选为体验版本」在「提交审核」旁边的下拉箭头里，先点该箭头，再点「选为体验版本」。弹出「体验版设置」并写明当前已有其他体验版时，页面路径留空，点「切换体验版」。随后出现带有效期的体验版二维码对话框，表示这次切换已经提交。重新加载版本管理页，确认带本次备注的那一条显示为体验版，另一条相同版本号不再是体验版。不要点击提交审核、删除、提交发布或发布。当前账号没有该操作权限时停止并报告，不要改成员权限。
  8. 验收：release 产物路径是项目根下的 `unpackage/dist/build/mp-weixin`，其中 `project.config.json` 的 appid 等于 `manifest.json` 的 `mp-weixin.appid` 且不是 `touristappid`，`cli upload` 退出码为 0。重新加载后的版本管理页里，体验版是本次 `versionName` 加本次备注的那一条。测试人员扫的是该页体验版二维码；这个码指向当前体验版，设为体验版后打开的就是这次包。开发版本二维码和开发者工具预览二维码不能当作体验版二维码。最终报告写明 release 产物路径、`apis/index.js` 哪些常量处于 dev、DCloud 顶层 appid、`versionName`、备注、上传结果、体验版是否已替换，以及没有提交审核、没有发布上线、没有提交 git。页面未登录或没有权限完成设为体验版时，明确写成体验版未更新。 -->

<!-- - 把当前项目的 `prod` 环境 `release` 包上传到微信公众平台，并按 `manifest.json` 的 `versionName` 把这次上传设为体验版，让版本管理页上的体验版二维码对应该版本，供测试人员扫码。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本任务只走 HBuilderX 的微信小程序发行编译，再用本机微信开发者工具 `cli upload` 上传发行产物，然后在版本管理页把本次上传选为体验版。用户执行本条即授权这一次开发版本上传，以及用本次上传替换当前体验版。`manifest.json` 有两个不同的 AppID：顶层 `appid` 是 DCloud 应用标识，`mp-weixin.appid` 是微信小程序 AppID。当前登录的 DCloud 账号不拥有顶层 `appid` 时，允许只替换这个 DCloud 标识。不授权改 `mp-weixin.appid`、提交审核、发布上线、修改服务器域名、隐私权限或体验成员名单。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli auto-preview` 和 `cli preview` 代替体验版，禁止把 `unpackage/dist/dev/mp-weixin` 当作上传目录，禁止 `cli publish` 带 `--upload true` 或 `--privatekey`。不要提交，不要 push。secret、测试账号、AppSecret、上传密钥和页面 URL 里的 token 不得写入 Skill、提交说明或回复。`cli publish` 退出码 0 只表示命令返回，不表示编译成功，更不表示已经上传。
  1. 定位工具：当场查找 HBuilderX 和微信开发者工具。macOS 命令行都是 `<安装路径>/Contents/MacOS/cli`。先执行 HBuilderX 的 `cli open`，等到 `cli user info` 能返回后再继续。`cli user info` 必须打出登录邮箱；只有 `0:user info:OK` 而没有邮箱，就是未登录。再执行 `cli publish mp-weixin --help`，确认有 `publish mp-weixin` 且 `--upload` 默认 false。微信开发者工具先执行 `cli -h`，确认有 `upload`；再执行 `cli upload -h`，确认必填 `-v` 和 `-d`。没有这些命令就停止。本仓库 `package.json` 没有小程序脚本，禁止新建 npm 脚本代替 HBuilderX。找不到这两个应用就停止并报告查找范围，不要擅自安装。
  2. 切到 prod 接口：读取 `apis/index.js`，并搜索项目里其它带 dev/prod 注释的生效赋值。生效值如果是注释里标成 dev 的域名或密钥，改成同一处注释里标成 prod 的值。dev 值留在注释里。已经是 prod 注释值就不要再改。至少包括 `origin`、`hpOrigin`、`passportOrigin`、`activateUrl`、`patientGatewayOrigin`，以及 `newPhoneLogin`、`newOTPLogin`、`sendHPOtp` 请求头里的 `x-client-secret`。`newOTPLogin` 旁边没有单独的 prod 注释时，使用本文件其它登录请求头注释里标成 prod 的 `x-client-secret`。`x-client-id` 的 dev 与 prod 注释值相同，保持不变。`utils/payment.js` 的 `paymenthost`、`utils/consult-pass.js` 的 `PAYMENT_HOST`、`packageB/pages/transaction/detail.vue` 的支付地址、`packageB/pages/consultation/chat.vue` 的视像地址和 `utils/index.js` 的静态资源地址没有成对的 prod 注释，不要自行发明 prod 域名，在报告里写明它们仍是原值。secret、测试账号和 AppSecret 不得写入 Skill、提交说明或回复。只改这些赋值，保留工作区里已有的其它改动。发行编译会把这些值打进产物，必须在编译前完成。不要提交，不要 push。
  3. 核对两个 AppID：发行前读取 `manifest.json`。`mp-weixin.appid` 是 `null`、空字符串或 `touristappid` 时，用 `git show HEAD:manifest.json` 里的 `mp-weixin.appid` 写回去。git 里也没有可用的微信 AppID 就停止，不要新造一个微信 AppID。先关闭 HBuilderX 里打开的 `manifest.json` 可视化页。这个页面开着时，发行会把 `mp-weixin.appid` 保存成 `null`。不要点可视化页的「重新获取」；项目名称不变时它会停在「获取中」，不会分配新的 DCloud AppID。
  4. 编译 release 产物：先把 `manifest.json` 复制一份临时备份。macOS 上执行 `chflags uchg` 锁住 `manifest.json`，再执行 `cli publish mp-weixin --project "<项目根绝对路径>"`，结束后立刻 `chflags nouchg`。项目路径含空格，必须加引号。不得追加 `--upload`、`--privatekey`、`--subPackage`。产物目录必须是项目根下的 `unpackage/dist/build/mp-weixin`。禁止改用 `unpackage/dist/dev/mp-weixin`。发行输出含「此功能需要先登录」时，请用户登录 HBuilderX 后再从本步继续，不要把退出码 0 当成编译成功。输出含「尚未绑定手机号」时，打开 `https://dev.dcloud.net.cn/pages/user/info`，请用户完成手机号验证；页面显示手机已验证后再从本步继续。输出含「appid 不存在」或「请在 manifest.json 中重新获取」时，到 `https://dev.dcloud.net.cn/pages/app/list` 核对「我的应用」和「参与协作应用」。当前顶层 `appid` 不在这两个列表里，就用当前登录账号新建一个应用类型为 uni-app 的应用，名称用 `manifest.json` 的 `name`，只把顶层 `appid` 换成新建应用返回的 `__UNI__` 标识，然后重新锁文件并再发行一次。不要改 `mp-weixin.appid`。编译是否成功只看产物里的 `project.config.json`：`appid` 必须等于 `manifest.json` 的 `mp-weixin.appid`，不能是 `touristappid`，并且要有 `projectname`。不符合就从临时备份恢复 `manifest.json`，不要上传。发行输出里的「请在微信小程序开发者工具中点击上传」不是本任务的上传。
  5. 登录开发者工具：执行 `cli islogin`。未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。开发者工具「设置 -> 安全设置」的服务端口未开启时，只在本机开发者工具里打开该开关后再上传。不要猜端口，不要改微信公众平台配置。
  6. 上传开发版本：只上传第 4 步已经核对通过的 release 产物。版本号只使用当前 `manifest.json` 的 `versionName`，不要另造版本号。备注写 `prod环境release，供测试扫码`，并附上东八区的上传时间，便于在同为该版本号的记录里认出这次包。执行 `cli upload --project "<release 产物绝对路径>" -v "<versionName>" -d "<备注>"`。项目路径含空格，必须加引号。退出码 0 才算上传成功。同一错误连续 3 次没有进展就停止并保留命令原文。上传成功只表示开发版本已更新，体验版二维码要等第 7 步完成后才算更新。
  7. 设为体验版：上传成功后，在已经登录的浏览器打开微信公众平台「管理 -> 版本管理」页，页面路径是 `https://mp.weixin.qq.com/wxamp/wacodepage/getcodepage`，并重新加载一次。不要把聊天记录或旧链接里的 `token` 写进命令、Skill 或回复。页面跳到登录时停止并请用户登录；上传结果和页面结果分开报告。在开发版本列表里只选择版本号等于本次 `versionName` 且备注等于本次备注的那一条。同版本号有多条时，禁止改选其他开发者或其他备注的记录。这一条上的「选为体验版本」在「提交审核」旁边的下拉箭头里，先点该箭头，再点「选为体验版本」。弹出「体验版设置」并写明当前已有其他体验版时，页面路径留空，点「切换体验版」。随后出现带有效期的体验版二维码对话框，表示这次切换已经提交。重新加载版本管理页，确认带本次备注的那一条显示为体验版，另一条相同版本号不再是体验版。不要点击提交审核、删除、提交发布或发布。当前账号没有该操作权限时停止并报告，不要改成员权限。
  8. 验收：release 产物路径是项目根下的 `unpackage/dist/build/mp-weixin`，其中 `project.config.json` 的 appid 等于 `manifest.json` 的 `mp-weixin.appid` 且不是 `touristappid`，`cli upload` 退出码为 0。重新加载后的版本管理页里，体验版是本次 `versionName` 加本次备注的那一条。测试人员扫的是该页体验版二维码；这个码指向当前体验版，设为体验版后打开的就是这次包。开发版本二维码和开发者工具预览二维码不能当作体验版二维码。最终报告写明 release 产物路径、`apis/index.js` 哪些常量处于 prod、DCloud 顶层 appid、`versionName`、备注、上传结果、体验版是否已替换，以及没有提交审核、没有发布上线、没有提交 git。页面未登录或没有权限完成设为体验版时，明确写成体验版未更新。 -->

<!-- - 改动后刷新真机UI: 页面、组件、文案或接口代码已经改动并保存后，把最新 dev 产物再自动预览到当前 adb 已连接的 Android 真机，让手机微信前台打开的小程序显示最新 UI。验收通过前不要自动停止。同一阻塞连续 3 次没有进展就停止并报告。本条不重装 HBuilderX 或微信开发者工具，不切换 `apis/index.js` 的环境，不重新导入项目，不启动真机调试，不提交，不 push。禁止执行 `npm run android:dev`、Gradle、Metro、`adb reverse tcp:8081`，禁止使用 `heals-app-rn` 的包名，禁止 `cli upload` 和发行上传，禁止改用 `unpackage/dist/build/mp-weixin`。
  1. 锁定设备：`adb devices -l` 只接受状态为 `device` 的一台手机。没有手机就停止。多于一台时列出序列号和 model 后停止，不要猜。后续 adb 命令都带 `-s <serial>`。用 `adb shell getprop persist.sys.timezone` 核对是否为 `Asia/Shanghai`。不一致只写入报告，不因此重装微信。
  2. 确认产物：dev 产物目录必须是项目根下的 `unpackage/dist/dev/mp-weixin`，且其中 `project.config.json` 含有 appid 和 projectname。AppID 以当前 `manifest.json` 的 `mp-weixin.appid` 为准。HBuilderX 运行会话还在、微信开发者工具已经打开该 dev 目录，并且这次只改了 `pages/`、`packageB/`、`components/`、`locale/`、`utils/`、`apis/`、`styles/` 时，走快路径。快路径不关闭微信、不重装微信、不重新导入项目。等该目录新于上次自动预览后再推送。运行会话不在、开发者工具没有打开该 dev 目录，或改动涉及 `manifest.json`、`pages.json`、新增静态资源时，用 HBuilderX「运行到小程序模拟器 -> 微信开发者工具」重新编译，并执行 `cli open --project "<dev 产物绝对路径>"`。项目路径含空格，必须加引号。该 dev 目录已经打开时，不要再开第二个项目。
  3. 准备手机微信：`adb shell monkey -p com.tencent.mm -c android.intent.category.LAUNCHER 1` 把微信拉到前台。自动预览要求手机微信与开发者工具是同一个登录账号，并且手机在线。`cli islogin` 未登录时执行 `cli login`，把二维码交给用户扫。扫码完成前不要反复重试。开发者工具「设置 -> 安全设置」的服务端口未开启时停止并说明这个设置，不要猜端口做 `adb reverse`。
  4. 推到真机：执行 `cli auto-preview --project "<dev 产物绝对路径>" --auto-preview-type mobile`。退出码 0 才算推送成功。同一错误连续 3 次没有进展就停止并保留命令原文。微信开发者工具的代码热重载只更新模拟器。真机要看到最新 UI，必须等这次自动预览成功。用户本轮没有另行要求断点时，不要启动真机调试。
  5. 验收：`adb exec-out screencap -p` 必须显示微信前台已经打开本小程序的最新界面，而不是只停在微信聊天列表或仍停留在改动前的旧界面。`cli auto-preview` 退出码为 0。HBuilderX 和控制台没有阻塞运行的红色报错。最终报告写明序列号、时区核对结果、走的是快路径还是重新打开、dev 产物路径、自动预览结果，以及没有上传、没有提交。域名白名单或登录账号不一致时停止并说明，不要改微信公众平台配置。 -->

