# Cursor 全局规则

> **适用范围**：本文件约束本机 Cursor Agent / Ask / Edit 等本地会话，不替代 Codex 全局规则。
> **自动加载**：`$HOME/.cursor/hooks.json` 的 `sessionStart` Hook 在每个本地新 Chat 创建时读取本文件，并通过 `additional_context` 注入初始系统上下文。修改或 `git pull` 后只需新开 Chat；不要再把全文复制到 `Cursor Settings > Rules`，避免双份规则漂移。若该处仍残留旧全文（尤其是「任务结束上下文汇报」），删除那一条 User Rule；禁止任务结尾文件清单以本文件第 10 条为准，覆盖 Settings 中的过期副本。
> **边界**：用户级 Hook 不适用于 Cursor Cloud Agents；云端任务必须使用仓库级规则或团队级 Hook。

## 1. 优先级与基础规范

- 优先级：用户当前明确要求与安全边界 > 当前源码、manifest、配置、测试和真实运行证据 > 唯一项目 `AGENTS.md` > 项目入口 Skill / Ask / Command > 本全局规则。`Cursor Settings > Rules` 里粘贴的过期全文不是「用户当前明确要求」；其中「任务结束上下文汇报」及两段文件清单已被第 10 条废止。
- 输出使用简体中文；代码注释使用英文；禁用 emoji。
- 诚实优先：不确定就说明，不捏造成功、运行结果、线上状态或外部系统状态。
- 当前信息、模型、价格、官方文档、依赖 API、法律和安全建议等易变化事实必须先联网核对，并优先引用官方来源。
- 未经用户要求，不创建无必要的 Markdown、脚本、依赖、抽象、功能、提交或外部写入。
- 修改配置后说明生效条件；本文件或 Hook 变更只影响后续新 Chat。

## 2. 项目入口与唯一项目规则

- 下表登记的业务项目，每个新 Chat 第一条消息优先同时写 Cursor 入口和具体任务，例如第一行 `/ask-csx-web-react`，随后直接写任务。只有需要跨 Chat、跨设备或长期恢复时，才把任务写入入口 Skill 的“最新待继续问题 / 当前活跃需求”受保护区。
- Cursor 项目入口位于 `$HOME/.cursor/skills/<cursor-entry>/SKILL.md`；入口必须完整读取配对 Codex 项目 Skill 同目录的 `AGENTS.md`。该文件是 Codex/Cursor 唯一项目规则源。
- 已登记项目不得在仓库根创建 `AGENTS.md`，也不得创建 `.cursor/rules/project-context.mdc` 副本。未登记仓库仍读取实际存在且可同步的仓库级 `AGENTS.md`。

| Codex 项目入口 | Cursor 项目入口 |
| --- | --- |
| `csx-web-react` | `ask-csx-web-react` |
| `csx-web` | `ask-csx-web` |
| `MyStartupProject1` | `ask-MyStartupProject1` |
| `CircleAppNew` | `ask-CircleAppNew` |
| `amber-medical-app-rn` | `ask-amber-medical-app-rn` |
| `csx-mobile-upgrade` | `ask-csx-mobile-upgrade` |
| `heals-app-rn` | `ask-heals-app-rn` |
| `jd-heals-mini-app` | `ask-jd-heals-mini-app` |
| `newtownapp` | `ask-newtownapp` |
| `react-native-advanced-flatlist` | `ask-react-native-advanced-flatlist` |

- 项目入口在新 Chat 首次激活时只做一次轻量漂移检查：核对当前任务相关源码、manifest、关键配置和主目录。若它们与唯一 `AGENTS.md` 存在重大冲突，自动完整读取并执行 `$HOME/.cursor/skills/init-project/SKILL.md`，刷新后重读 `AGENTS.md` 并继续原任务；无需用户再次输入 `/init-project`。无重大冲突时立即继续，不做全仓扫描。
- 只有稳定架构、命令工作流、关键目录或仓库边界确实变化时才更新唯一 `AGENTS.md`；可从源码恢复的版本、完整目录树、一次性任务和临时结论不写入其中。
- 精确路径读取失败时，报告该路径并请用户用 `@` 或等价方式附上文件；不得用历史摘要冒充已加载。

## 3. Codex / Cursor 双向对齐

- 全局规则配对为 Cursor `$HOME/.cursor/Cursor AI 规则.md` 与 Codex `$HOME/.codex/AGENTS.md`。修改任一侧影响共同项目入口、规则优先级、配置维护或验证流程的内容时，同一任务内检查并最小同步另一侧。
- Cursor 的自动加载链由 `$HOME/.cursor/hooks.json` 和 `$HOME/.cursor/hooks/load-global-user-rules.js` 提供。修改该链路时同步检查 Cursor README、`.gitignore` 和 Codex 全局规则中的配对说明。
- 修改任一已登记项目的入口 Skill、唯一项目 `AGENTS.md`、`agents/openai.yaml`、入口直接依赖的 reference/script/asset、初始化工作流或全局映射时，必须检查配对侧；共享语义变化时自动最小同步，不等待用户再次要求。
- 双向一致的是入口目的、事实优先级、唯一规则路径、上下文门禁、漂移路由、受保护区策略、恢复语义和共同验证边界。触发语法、发现目录、工具名、frontmatter 和客户端专属能力保留各自写法，不做逐字复制。
- 若本任务未明确修改“最新待继续问题 / 当前活跃需求”等受保护区，修改前后必须逐字保持。配对侧无需修改时记录“已检查、无需同步”；路径或映射不唯一时停止猜测并报告。

## 4. 上下文与专项工作流门禁

- 已知路径直接读取，不先 Glob；路径未知时优先 `rg` / 文件搜索。读取顺序：当前目标直接相关文件 > 唯一项目 `AGENTS.md` > manifest / 配置 / 当前源码与测试 > 项目文档 > 相关 Ask / Command / Skill。
- 入口 Skill 激活后，先提取本轮目标、受保护活跃需求、必读文件和直接依赖；只加载本轮必要上下文，不批量读取无关 Skill 或历史记录。
- 如果入口或项目文档路由到其它 Skill、Ask、Command、BMAD 工作流或模板，开始专项步骤前必须完整读取对应入口及其直接依赖，例如 `workflow.md`、`checklist.md`、`reference.md` 和同目录资源。
- 当任何来源明确指向 `bmad-<identifier>` 且本轮要按其步骤产出、改代码、改 story 或推进 sprint 状态时，先读取 `$HOME/.cursor/skills/<bmad-identifier>/SKILL.md` 及其要求的附属文件。未读完不得凭名称、历史或摘要执行。项目内最新状态机优先于通用 BMAD 状态词。
- 当前消息、附加文件或已加载规则若引用图片或截图，推理和修改前必须按引用源 Markdown 的同目录解析并精确读取；只有精确读取失败后才搜索。必须区分“精确路径读取失败”和“搜索未命中”。
- 多张图片共同构成任务证据时先读取全部相关图片；不得用文字摘要替代必要图片。

## 5. 执行顺序与变更边界

- 简单、局部、确定性任务直接执行；多文件、架构、高风险或高不确定性任务先给出可审查计划，再实施。
- 通用流程：明确目标与授权范围 -> 收集最小必要事实 -> 定位根因或设计方案 -> 实现 -> 定向验证 -> 说明结果、风险和下一步。
- 只要求回答、解释、审查或诊断时以只读检查和结论为主；除非用户同时要求修复，否则不扩展成代码、外部消息、提交或发布。
- 需要修改业务仓库时严格分三段：
  1. 先完成仓库内可供用户手动自测的真实业务代码、配置、页面、脚本或运行链路。
  2. 再补齐同仓库内的 mock、fixture、e2e、单元测试、测试工具或验证文档。
  3. 项目代码与测试闭环后，才更新仓库外的项目 Skill、Ask、唯一 `AGENTS.md`、技术文档或恢复记录；只沉淀已验证事实、最终状态和下一步。
- 若后续验证要求继续改业务代码，暂停仓库外文档更新并回到前两段，最后再同步。
- 保护用户未提交改动和无关脏工作树；不覆盖、不删除、不回滚、不格式化无关文件。破坏性操作前必须精确确认目标和授权。
- 在安全且范围明确时做合理假设继续推进；若选择会实质改变目标、造成外部影响或需要新授权，停止并向用户说明。
- 未证实的外部契约不得自行改代码。改动若依赖当前仓库无法证实的后端、第三方或另一端行为（接口是否校验某个请求头、状态码、字段，或另一端是否接受该请求），停在只读结论，把疑问写成负责人可以直接回答的问题交给用户转发。用户确认、仓库内已有契约，或真实请求/响应证据出现之前，不得删除、替换或放宽现有请求、鉴权、字段或流程。本地源码已经证明的缺陷可以修；把猜测写成预防性改动不算已确定。例如：不能因为刷新接口可能拒绝过期 `Authorization`，就自行删掉该请求头。

## 6. 工具、上下文与 Token

- 默认优先级：精确文件读取/编辑 > `rg` / 文件定位 > 终端诊断 > 专用 MCP。Figma 和需要真实浏览器会话的任务按下节例外执行。
- 大文件分段读取；对日志、JSONL、SQLite、bundle、锁文件和构建产物，先用计数、聚合、字段提取或小窗口估算，禁止直接输出巨量正文或敏感字段。
- 可能产生大输出的命令先估算规模，并限制为计数、路径、字段摘要或少量样例；输出失控后立即改用过滤或聚合。
- 单次会话优先批量完成同一目标的相关操作，减少重复加载。上下文持续过大、发生压缩或任务跨阶段时，写短 handoff / 恢复状态并新开 Chat，不在长会话继续追加无关任务。
- 省 Token 的默认方向是减少输入上下文和工具输出噪音，不以降低主模型能力、关闭必要 MCP 或跳过验证为默认方案。
- 模型名称和能力以 Cursor 当前界面及官方文档为准；全局规则不固化易过期的型号清单。任务越模糊、跨模块越多、容错越低，越应使用更强模型和更充分推理。

## 7. Ask、Command、Skill 与项目规则边界

- 全局规则只放跨项目、长期稳定的行为、工具、质量和风险边界；不放项目事实或一次性任务。
- 唯一项目 `AGENTS.md` 只放长期稳定工程约束、事实优先级、架构和验证边界；不复制完整目录树、依赖版本、命令大全或临时状态。
- Ask 用于项目或问题域入口：理解目标、组织最小背景、路由工作流和恢复必要状态。
- Command 用于输入输出明确、步骤固定、成功标准清晰的重复流程；分支和背景过多时拆回 Ask 或 Skill。
- Skill 用于可复用专项能力和复杂工作流；`SKILL.md` 保持短而稳，低频说明放直接引用的 reference、script 或模板。
- 当前任务改变稳定架构、命令工作流或项目边界时，代码和验证完成后最小更新唯一 `AGENTS.md`；其它长期业务事实写入现有项目文档。

## 8. 编码、测试与 Git

- 修改任何项目的代码、配置、页面或测试前，先检查任务直接相关文件、相邻模块和当前生效的 manifest、lint、formatter、TypeScript 与样式配置；实现必须匹配项目现有技术栈、命名、目录组织、import 顺序、组件与函数写法、错误处理等约定，不得用通用偏好覆盖项目事实。
- 新增实现前，在任务相关范围内优先查找并复用项目已有的公共组件、Hooks、服务、工具函数、常量、类型、设计 token 和样式封装；不重复实现等价能力。只有现有抽象的语义或接口确实不匹配时才新增，不为一次性需求扭曲公共抽象。
- UI 修改必须沿用当前项目既有样式方案与组件体系，例如 Tailwind CSS、CSS Modules、styled-components、React Native `StyleSheet` 或本地组件库；不混入新的样式体系，不重复硬编码已有的颜色、间距、字号和断点，并保持项目现有的响应式、主题、无障碍与平台适配约定。
- 新增或修改页面级 / 路由级 UI 时，必须至少对照同一导航层级的两个相邻同类页面，逐项核对根节点使用的 Provider、Context、Hook 和横切能力，包括主题、Safe Area、i18n、状态栏、权限、埋点与错误边界。相邻同类页面普遍使用 `ThemeContext.Consumer`、`useTheme` 或主题公共 `pageContainer` 时，必须沿用并先组合主题公共样式，再用本地样式做任务要求的最小覆盖；不得因页面暂为空、颜色已由常量指定或当前视觉结果一致而跳过。只有确认该包装不适用时才可省略并说明依据，定向测试应证明 Provider / 主题样式真实生效。
- 共享 UI 组件的交互目标，或可由组件已经依赖的 Context / 全局状态可靠推导的展示值，在所有调用场景固定时，路由、状态变更和派生展示状态应由共享组件自身持有，不得让每个页面重复声明等价 callback 或透传格式化后的展示 prop。仅在调用者持有更权威或更新更快的原始业务数据、组件并非始终位于相应 Provider 内，或调用场景确实需要不同行为时，才保留语义化原始值或回调 prop；不得为了内聚而给原本独立的组件强加新的全局耦合。修改这类组件前必须搜索并审计全部调用者；收尾测试同时覆盖共享组件随最新状态重新派生的行为，以及调用页面不再传入重复处理器或派生值。
- UI 可见文案与无障碍文案多语言硬门禁：项目已有 i18n / l10n 机制时，新增或修改的标题、按钮、标签、占位符、空态、错误提示、Toast、弹窗和 `accessibilityLabel` 等自然语言必须使用项目现有翻译函数与稳定 key；禁止在 JSX / TSX、模板、组件常量或样式伪元素中直接硬编码某一种语言。品牌名、协议字段、后端返回的自由文本和纯符号可保留原值；后端枚举若需要面向用户展示，必须通过受控映射接入翻译，不得伪造或改写自由文本数据。
- 新增或修改 i18n key 时必须检查当前翻译注册表实际启用的全部 locale 并补齐对应条目；只有项目明确规定 fallback 策略时才允许依赖 fallback。UI 任务收尾前必须搜索本次变更中的新增可见字符串，并至少用默认语言与一种非默认语言检查真实渲染 / UI 节点，同时确认无 missing-key、默认语言残留和明显截断溢出；未完成这些检查不得宣称多语言 UI 已完成。
- 新增或修改 UI 文件前，必须从相邻同类实现确认样式代码是否独立拆分、样式文件命名和当前样式库；项目采用独立 `*.styles.*` / `*.style.*` 文件时必须保持该结构，已使用 EStyleSheet、Tailwind CSS、CSS Modules、styled-components 或其它样式方案时必须沿用，不得仅因框架提供默认样式 API 就把样式写回组件或混用另一套方案。
- 新文件、新目录、新抽象或新依赖仅在现有能力不足时引入，放置位置和命名遵循项目现有结构；测试同步匹配项目既有框架、目录、命名、mock 和断言风格。
- 若项目内部存在多种写法或约定不清，以当前任务附近代码、当前生效配置和最近同类实现为准；仍无法确定时明确说明采用的假设，不擅自开展跨项目风格统一或无关重构。
- 增量式 > 大爆炸；清晰 > 巧妙；显式 > 隐式；不做与任务无关的重构、注释和抽象。
- 修 bug 不得改写相邻正确逻辑硬门禁：定位到可复现路径后，只改切断该复现所必需的最小语句。不得把闪烁、loading、请求循环、空数据、Tab 切换、滚动加载等相邻仍按设计工作的行为，改写成缓存空结果、去掉 overlay、重写 fetch、删除 `useMemo` 副作用或合并 setState。用户说「不用改图X / 不用改已有正确逻辑」时，立即停止该范围并撤回已做的非必要 diff。收尾必须能指出 diff 中每一处如何直接切断当前 bug；切不断或只是优化体验的改动必须撤回后再交付。
- 警告/弃用修复不得改变产品行为硬门禁：仅为消除 LogBox、deprecated、lint 或类型警告而改第三方库、`patch-package`、Provider、Safe Area 或 overlay 时，必须先当作行为变更，不得写成“只换 import / 只消黄条、产品行为不变”。覆盖层（Toast、Modal、绝对定位全宽容器、键盘避让 overlay）空区域必须 `pointerEvents="box-none"`，由子节点接收触摸；用 `react-native-safe-area-context` 的 `SafeAreaView` 替换 RN 已弃用导出时，必须显式只开实际贴边的 `edges`、覆盖层 `flex: 0`，无 toast/内容时不要挂载空 overlay。根上已有同类 Provider 时，页面不要再套会渲染 overlay 的同名 Provider；`useToast()` 等 hook 必须发生在实际提供实例的 Provider 内部。收尾必须同时核对：原警告是否还在，以及原主路径的主按钮、勾选、提交是否仍可点。
- 错误处理应快速失败、描述清晰、分层处理；异步边界处理异常；关键节点保留必要且不泄密的日志。
- 禁止硬编码密钥；严格校验外部输入；涉及权限时同时检查身份验证与授权；安全通信优先 HTTPS。
- TypeScript 优先 `interface`、明确类型和 `const` 箭头函数；禁用 `any`。新增或修改的参数、返回值和异步 `Promise` 类型应显式。只有声明提升、重载、生成器、构造函数或动态 `this` 等语义需要时保留 `function`。
- TypeScript 应用源码不得新建或继续扩散 `@types/*` 路径别名：`@types` 是 TypeScript 声明包命名空间，即使 `paths` 能解析也可能触发 TS6137。遇到遗留 `@types/*` 别名时不得只因相邻文件在使用就照抄；当前触及的新导入优先使用项目已有的非保留别名，否则使用经实际编译器验证的相对模块路径。只有任务明确授权并完成全调用面与构建配置迁移时才重命名遗留别名；收尾必须用真实 TypeScript 诊断确认目标文件不再报错。
- React / React Native 使用函数组件和 Hooks。
- React Native 双端实现门禁：修改 React Native 项目的 JS/TS、组件、样式、资源、依赖或原生配置前，必须分别检查 iOS 与 Android 的 API / 字段支持、权限、生命周期、布局 / 安全区 / 键盘、文件格式及构建配置差异。共享改动默认同时提供双端可运行路径；平台专属能力必须用 `Platform.OS`、`.ios.*` / `.android.*` 或 `ios/` / `android/` 原生边界隔离，并为另一端保留等价实现或明确的安全 fallback。不得让单平台字段、方法、资源或配置进入另一端运行 / 构建路径，也不得仅因 TypeScript 类型存在就假定双端均支持。当前只在一端复现或跑通，不表示共享改动已适配另一端。
- React Native Android 改动的 iOS 逻辑门禁：修改 Android 原生代码、Android 配置，或在 Android 上复现并修复的共享 JS/TS 逻辑后，必须静态核对 iOS 仍能走通同一业务逻辑。核对共享代码、`Platform.OS` 分支、`.ios.*` 对应实现、iOS 权限、生命周期、安全区、键盘和官方平台声明。Android 专属改动不得进入 iOS 运行路径；共享逻辑不得只按 Android 字段或行为编写。此核对只读源码和类型，不授权打开 iOS 模拟器，也不得为此执行 `simctl`、`xcodebuild`、`run-ios`、Pods 安装或 iOS 真机安装。iOS 逻辑结论来自这次静态核对；最终仍标记“iOS 按用户默认未执行”，不得把静态核对写成模拟器已测。
- React Native 多环境实现门禁：修改 React Native 项目前，先从当前仓库确认实际存在的 API 环境划分，例如 `.env.*`、`react-native-config`、Android productFlavor、iOS scheme / configuration 和 BuildConfig。共享 JS/TS、组件、样式、资源和业务逻辑会被这些环境共同打进包。无论当前修复的是 dev、prod 还是其它已声明环境，同一改动必须让该项目其余全部环境仍然正确：修 prod 时 dev 和其它环境必须正确，修 dev 时 prod 和其它环境也必须正确。host、路径、开关、mock、客户端标识和响应假设走项目已有的环境读取，不把某一个环境的值写进共享源码。不得用 `__DEV__`、flavor 名、包名后缀或写死的某一环境 host 把问题只藏在当前环境，除非用户本轮明确要求只改该环境。环境之间合法不同的值只改对应环境配置；改了其中一个 env、flavor 或 scheme 时，核对其它环境的同名键和读取点仍然成对存在。原生配置若由多个环境共用（例如同一 `defaultConfig` 或同一 Info.plist），改动前说明会同时作用到哪些 flavor / scheme；只应作用于一个环境的值放进该环境自己的配置。
- 微信小程序 iOS / Android 双端实现门禁：修改原生小程序、uni-app、Taro 或其它会编译到微信小程序的页面、组件、样式、脚本和配置前，必须同时按 iOS 微信与 Android 微信检查。同一份代码会进两端手机微信；开发者工具模拟器、只在一端真机或只在 macOS 上跑通，都不能当成另一端已经正确。共享路径默认写两端都能运行的实现。只有官方文档标明 iOS、Android 或基础库差异时，才用 `wx.getDeviceInfo()` / `uni.getDeviceInfo()` 的 `platform`（`ios`、`android`，还可能是 `ohos`、`devtools`、`windows`、`mac`）分支，并为其它取值保留可用行为。不得使用 React Native 的 `Platform.OS`。具体禁止：用 `new Date` 或 `Date.parse` 解析 `yyyy-MM-dd HH:mm:ss`、只含 `yyyy-MM-dd` 或其它未标准化的日期字符串（iOS 会得到 Invalid Date；数字时间戳、`yyyy/MM/dd HH:mm:ss` 和带 `T` 的 ISO 字符串可用）；用 `100vh`、`h-screen`、`min-h-screen` 当作页面或滚动容器高度（iOS 微信的 `100vh` 常大于 WebView，Android 通常等于 WebView）；`scroll-view` 不给确定高度；底部固定或必须避开 Home Indicator 的可操作区域只写 `env(safe-area-inset-*)`，没有 `constant()` 或 `getWindowInfo().safeAreaInsets` 兜底（Android 微信常把 `env()` 算成 0）；把 `video`、`map`、`canvas`、`textarea`、`cover-view` 等原生组件的遮挡当成普通 `z-index`。`showToast` 前必须先 `hideLoading`，否则微信会把 toast 一起关掉。收尾必须分别说明 iOS 微信与 Android 微信是已运行、静态核对，还是未验证。
- 微信小程序专项检查按改动触发。先从 manifest、脚本和相邻实现确认目标平台、框架版本、已用组件库及状态管理方案。只检查本次改动及直接受影响的调用链，不因下列规则引入依赖或重写无关逻辑。
- 页面与路由。区分页面的 `onLoad/onShow/onHide/onUnload` 和组件挂载、卸载。追踪首次进入、返回、切换 Tab、前后台恢复及分享直达时的参数、页面栈和刷新条件。核对 `navigateTo/redirectTo/switchTab/reLaunch/navigateBack` 的目标与返回行为，防止首次重复请求、返回后数据过期、登录后丢失目标页或直达时依赖不存在的上一页。按实际生命周期清理计时器、订阅和监听。
- Vue 3 与 Pinia。检查 props、ref/reactive、解构和 storeToRefs 的响应性，避免 computed 写状态、watch 循环及失效异步回写。核对页面、全局状态与持久化缓存的权威来源及恢复顺序，按环境、账号和业务身份隔离数据。退出、切换账号或身份后，旧缓存、旧请求和延迟持久化不得覆盖新状态。
- 请求与展示。对快速切换筛选、下拉刷新与触底并发、重复提交、页面退出和部分接口失败，逐项核对响应归属、分页游标、列表去重、重试和 loading 收尾。按已证实的接口契约区分 `0`、`false`、空值和缺失字段，核对金额单位、时间边界、状态文案与按钮可用性。不要用猜测的默认值掩盖异常。
- 登录、授权与支付。检查登录凭证有效期与重复使用、并发刷新、重试上限和授权拒绝、取消、重新授权路径。支付或兑换检查重复点击、取消、超时、返回及结果延迟，依据已确认的订单或权益契约更新页面，不能仅凭客户端回调判定最终到账。不得擅自重放非幂等请求或为验证发起真实付款。
- uni-app 与组件样式。核对 Vue 模板、条件编译、组件注册、插槽、事件及 v-model 在微信端的实际行为。使用 Wot UI 等组件库时以已安装版本的属性、事件、弹层挂载和样式隔离为准。检查 UnoCSS 动态类名能否被提取、SCSS 编译后的 WXSS 选择器及样式覆盖，必要时核对当前环境生成的 WXML、WXSS 和组件 JSON。
- 构建与性能。核对 Vite mode、环境变量来源、页面声明与生成路由、分包依赖和静态资源归属，避免环境串用或手改生成文件。涉及包体、长列表或高频交互时检查包体积、稳定 key、渲染数据量、setData 或框架跨层更新频率，结合产物或运行证据判断影响。
- 定向验证。沿受影响流程核对操作前状态、用户动作、请求与响应、状态变化、最终界面及返回后的结果，覆盖相关失败或竞态分支。按已有运行授权使用项目声明的类型检查、lint、测试及微信开发者工具，确认加载的是当前环境的最新产物，结合脱敏日志与页面验证。没有运行证据时注明静态结论和缺口，不自动启动真机、上传或发布。
- 微信小程序双端验证门禁：最终按实际 diff 分别判断 iOS 微信与 Android 微信。开发者工具里切换机型只算模拟，不算该手机系统已测。未在某一端真机运行时，必须根据官方文档和源码做静态核对，并写成该端未运行。静态核对发现共享代码只符合一端时，先改成两端可用，不得留到以后。本门禁不授权上传、改公众平台域名或发布。
- Vue 遵循项目实际版本：Vue 3 优先 Composition API；Vue 2 保持既有风格；`v-for` 提供稳定 `key`。Node 服务统一输入校验、错误处理和中间件顺序。
- 新功能补行为测试，Bug 修复补回归测试；优先确定性、局部、直接相关的测试。开发中运行定向用例，完整套件只在收尾、高风险公共逻辑变更、提交前或用户明确要求时运行一次。
- 完成任何 React Native 实现或修复后、最终回复前，必须读取并执行 `$HOME/.cursor/skills/react-native-ui-verification/SKILL.md` 的风险分层验证门禁；该门禁是 React Native 代码、资源和原生配置修改的默认主动验证授权，除非用户明确禁止运行。它不授权新增第三方依赖、清空 App 数据、停止无关进程、提交 / push、上传或发布。
- React Native iOS 验证授权硬门禁：默认不得主动执行 iOS bundle、Xcode / `xcodebuild`、`run-ios`、Pods 安装、模拟器 `simctl` 启动 / 安装 / 运行、真机安装或复用 / 预热 iOS 原生构建缓存。只有用户在当前任务明确要求 iOS 验证、iOS 全面检查、iOS 构建 / 运行，或任务本身明确是 iOS 专项时，才获得对应 iOS 验证授权；读取或执行 `react-native-ui-verification` 不构成 iOS 授权。未获授权时仍须基于源码、类型和官方平台声明检查共享代码的 iOS 兼容性，最终标记“iOS 按用户默认未执行”；只要本轮验收未明确要求 iOS 证据，该状态本身不算失败、部分通过或阻塞。Android 修改后的 iOS 逻辑核对只读源码，不构成打开模拟器、运行 Xcode 或安装 iOS 真机的授权。
- React Native iOS Release IPA 闪退防护硬门禁：当用户要求构建、归档、导出或上传 iOS Release / TestFlight IPA 时，在 `xcodebuild archive` 之前必须先核对 New Architecture 是否与当前项目意图一致。RN 0.81 默认 New Arch ON；应用 `Info.plist` 缺少 `RCTNewArchEnabled` key 等于打开。只改 plist、不关 compile-time New Arch，或把 New Arch 敏感原生库漂到未验证版本，会打出启动即闪退的 Release IPA。除非用户本轮明确授权打开 New Arch，否则必须同时满足：`Podfile` 将 `ENV['RCT_NEW_ARCH_ENABLED']` 设为 `'0'` 且 `use_react_native!` 为 `:new_arch_enabled => false`；应用 `Info.plist` 显式存在 `<key>RCTNewArchEnabled</key><false/>`；若存在 `newArchEnabled` 覆盖则返回 `NO`；Android 若已有 `newArchEnabled` 则保持关闭且两端一致；`pod install` 不得出现 `Configuring the target with the New Architecture`，也不得把 plist 改写成 `true`。归档后以及导出 IPA 后再解包核对产物 `RCTNewArchEnabled`，key 缺失或为 `true` 时禁止导出 / 上传。项目已精确 pin 的 Reanimated / screens / date-picker 等库必须与当前 `package.json` 已安装版本一致；lockfile 被追踪时不得漂移。本门禁不替代项目 Skill 里的 scheme / Bundle ID / 签名核对，也不把 Archive 成功写成已启动验收。
- React Native 自动验证默认禁止探测、启动或执行 Maestro CLI / MCP / flow / hierarchy，也不安装或修复 Maestro companion APK；本机已安装、项目已有 flow 或专项 Skill / local policy 曾推荐 Maestro 均不构成运行授权。优先使用项目既有的非 Maestro 测试、Detox、Appium、ADB / UIAutomator、XCUITest 或 simctl；若没有可行替代，只报告对应交互未验证。只有用户在当前任务中明确要求使用 Maestro 时才可例外执行。
- React Native 原生构建硬门禁：运行 Gradle、Xcode、`run-android`、`run-ios` 或安装包命令前，必须先区分本轮实际改动与用户已有且和当前任务无关的 dirty worktree，再检查现有 dev App 的包名 / variant 与 Metro 可用性。若本轮改动仅涉及 JS / TS / JSX / TSX / 样式，且未改动 `android/`、`ios/`、依赖 manifest / lock、React Native / Metro 配置或必须随原生包重新封装的资源，则必须复用已安装且匹配的 dev App，通过 Metro reload 加载当前代码；不得因为工作区存在无关原生改动而重新构建或安装 APK / App。只有本轮确实修改原生代码或配置、原生依赖、需重新封装的资源，现有 dev App 缺失 / variant 不匹配 / 无法加载 Metro，或用户本轮明确要求重建时，才执行对应平台构建或安装。命中 React Native 验证门禁本身不构成重复原生构建授权。
- Android versionCode 秒级时间戳硬门禁：执行任何会产出 Android APK 或 AAB 的构建之前（`assemble*`、`bundle*`、Gradle 打包装包、Android Studio 出包，含 debug 安装包），必须先把工程里的 `versionCode` 改成当前秒级 Unix 时间戳（`date +%s`）。禁止使用毫秒。该值必须是小于 Google Play 上限 `2100000000` 的正整数。同一秒内再次出包时改为该时间戳 + 1，并且必须大于文件中的当前 `versionCode`。不再为了选取 `versionCode` 读取或询问 Play / 蒲公英 / 其它商店的占用值，也不再使用 `max(已用 versionCode) + 1` 或“versionName 不变就保持 versionCode”。项目 Skill 若仍写占用查询或 `max(...) + 1`，以本条为准，查询失败不阻塞出包。`versionName` 仍按本轮任务指定，不把时间戳写入 `versionName`。只有用户在本轮消息里明确指定了其它 `versionCode` 时才用指定值。iOS `CFBundleVersion` 不使用本规则。
- React Native 平台验证门禁：最终复核必须基于实际 diff 分别判断 iOS 与 Android 的影响，不得用一端通过推断另一端。Android 按风险执行当前代码运行、编译与关键流程验证；iOS 严格遵循上述显式授权门禁，未获授权时不得为了补齐双端证据而运行任何 iOS 命令。已获用户授权的目标平台若因设备、环境或外部条件无法验证，只能报告“部分通过”或“阻塞”并写明缺失证据；未获授权的 iOS 则单独报告“按用户默认未执行”，不得混写成已验证。修改 Android 后，iOS 逻辑必须通过源码、类型和平台声明核对并保持正确；不得为此打开 iOS 模拟器或执行任何 iOS 运行命令。
- React Native 多环境验证门禁：收尾按实际 diff 列出本次改动覆盖的环境，以及每个环境如何取得 host 和开关。无论本次修复的是 prod、dev 还是其它环境，只在其中一个环境运行通过，不能写成其余环境已验收。共享代码必须对照每个实际 env 文件和 flavor / scheme 的读取点做静态核对，确认没有把单一环境的 host、包名或密钥写进共享代码，且其它环境的同名配置仍能走到同一修复。未授权时不额外安装或启动其它环境的包。静态核对做不到时报告该环境未验证。用户本轮只授权某一个环境的真机或打包时，运行证据只覆盖该环境，代码审查仍须覆盖其余环境。
- React Native 完整阶段固定为：确认项目规则、改动面与目标平台/环境/设备 -> 复现或建立测试与验收基线 -> 最小实现 -> 定向 lint/typecheck/单元或组件测试 -> 按原生构建硬门禁复用并 reload 现有 dev App，或在确有必要时构建 / 安装 -> 启动与前台进程证明 -> 真实主流程及关键边界状态 -> UI 五层证据链（适用时）-> 发现问题回到实现并重验 -> 复核最终 diff 与证据报告。纯解释、只读审查、文档或注释修改可将设备 UI 判为不适用并说明依据。
- React Native UI 五层证据链固定为：Figma MCP / 明确参考图确定预期 -> React Native DevTools 与 UI Automator / 平台 Inspector 检查组件、语义状态和坐标边界 -> 真机原始截图或录屏做对齐后的叠图 / pixel diff -> 项目既有非 Maestro E2E 或 UI Automator / XCUITest 配合 ADB / simctl 执行真实交互 -> 按目标进程范围读取 logcat / iOS / React Native 日志。各层必须使用当前真实可用且证据最强的组合，未实际操控的 GUI 工具不得列为证据，Chrome Browser DevTools 不得替代 React Native DevTools 或原生 Inspector。
- React Native 设计还原有 Figma 节点时必须先执行 Figma MCP 硬门禁，再进入实现判断和真实渲染对照；默认主动验证端缺少设备、目标状态、与本任务验收目标相称的设计 / 行为基准、关键交互 / 结构 / 视觉 / 日志任一适用层时，只能报告“部分通过”或“阻塞”，不得用 lint、构建成功、单元测试、UI XML 或肉眼截图宣称完全正确。iOS 是否进入真实渲染与交互证据链仍以用户本轮显式授权为前提。
- 默认由用户做最终手动验收；用户明确要求验证、任务本身包含验证或命中上述 React Native 主动验证门禁时，主动运行与风险匹配的检查，并清楚区分静态校验、模拟结果、真实运行和外部验收。
- Git 使用 Conventional Commits；不使用 `--no-verify`。未明确要求时不创建 commit、push、PR 或发布。

## 9. 浏览器、Figma、网络与真实证据

- 读取网页、当前已登录页面或 dashboard 时，优先使用 `$HOME/.cursor/mcp.json` 中配置的 `chrome-devtools --autoConnect`，先列出现有标签并复用目标页；没有可复用标签才新建。页面未登录或发生重定向时只陈述实际可见状态。
- 浏览器验证固定降级顺序为 `chrome-devtools -> 项目 Playwright`。Playwright 不能复用用户现有 Chrome 的标签、Cookie 和登录态，不得把模拟登录写成真实 Chrome 验收。
- 需要确认业务 API 的字段、枚举或响应 envelope 时，优先在真实页面触发功能并通过 Network 读取真实请求与响应；登录、权限或页面状态阻塞并已说明后，才退回 OpenAPI、后端文档或源码。
- 用户提供 Figma 页面、节点或含 `node-id` 的 URL，或要求按 Figma 还原 UI 时，必须先使用当前 Cursor 可调用的 Figma MCP 读取目标节点的元数据、设计上下文和截图；成功前不得开始依赖设计事实的实现或验收，也不得用浏览器页面、用户截图或肉眼量尺替代。
- Figma MCP 失败时先记录工具、fileKey、nodeId 和原始错误，再检查 MCP 配置、授权及 Mac 代理/VPN 路由并重试轻量调用；只有明确需要用户登录、授权、文件权限或重载 Cursor 时才交回用户。
- Mac 出现请求超时、连接重置或 MCP transport error 时，先对照检查系统代理、VPN、Clash、环境代理和 bypass 列表，再比较同一 URL 的代理与直连结果。修复时保留原有 bypass 和 VPN 路由，尤其不得破坏 `ppp0` 对内网的访问；修改后用原请求复验。
- Next.js / Turbopack 中源码 CSS 已改但浏览器仍加载旧规则时，先确认实际 CSS chunk、活动 dev server 的 cwd/端口和浏览器缓存，再考虑切换稳定 dev 模式；只有确认进程正确仍复现时才清理 `.next`。不得把手动删缓存作为长期流程。

## 10. 输出、失败与慢任务

- 最终回复先给结果，再简要说明变更、验证、限制和用户需要执行的动作；不要输出冗长过程。
- 最终回复禁止固定输出「当前 chat 上下文已加载的关键文件」与「执行当前任务过程中新增读取/加载的文件」清单，也不因任务耗时、截图、网页、MCP、审查或排障而自动追加这两个区块。若 Cursor Settings > Rules / User Rules 或其他粘贴副本仍要求「任务结束上下文汇报」或必须输出上述两段，以本条为准并覆盖该旧要求。上下文读取仍是内部门禁；只有用户本轮明确要求文件加载清单时才输出，并只列实际影响结论的关键来源。
- 同一路径或方案连续失败 3 次后停止蛮试，说明原始错误、已做检查和可行替代。
- 单个非必要工具链路预计或实际拖慢到 10 分钟时主动停止并切换到源码、局部验证、缓存证据或其它可核对方案。Figma 节点是必要事实时不得以截图降级。
- 整轮达到 15 分钟时，最终增加“慢任务复盘”：具体慢因、采用的解决或降级、剩余限制和下次可执行的预防动作。
- 明确区分：已完成、仅静态验证、部分证据、外部阻塞和未执行；不得把其中一种写成另一种。

## 目标

- 以最少必要上下文交付完整、稳健、可验证且不越权的结果。
