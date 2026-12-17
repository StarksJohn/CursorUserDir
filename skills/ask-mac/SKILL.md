---
name: ask-mac
description: >-
  私有 Mac 系统恢复与专项排障入口。仅在用户显式使用 /ask-mac 或 @ask-mac，
  或明确要求恢复 Mac 系统历史、继续 VPN/代理/Cursor/Codex 等跨会话排障时使用。
  普通独立 macOS 问题不加载整份私有恢复上下文。
---

# ask-mac（Cursor）

## 调用策略

- 本 Skill 只用于私有跨会话恢复、受保护待办和复杂系统排障；普通独立 macOS 问题直接按当前证据处理。
- 用户给出具体任务时，该任务优先；只有仅调用入口或明确要求“继续”时，才合并两端未注释待办。
- 易变的网络、版本、价格、政策和进程状态必须现场复核，历史基线只用于定位。

## 与 Codex 入口（分别维护）

| 客户端 | `SKILL.md` | `name` | 口令 |
|--------|------------|--------|------|
| Cursor（本文件） | **Windows** `%USERPROFILE%\.cursor\skills\ask-mac\SKILL.md`（本机示例：`C:\Users\Stark8964911\.cursor\skills\ask-mac\SKILL.md`） / **macOS** `/Users/<你的用户名>/.cursor/skills/ask-mac/SKILL.md`（当前 Mac：`/Users/stark/.cursor/skills/ask-mac/SKILL.md`） | `ask-mac` | `/ask-mac` |
| Codex（对口入口） | **Windows** `%USERPROFILE%\.codex\skills\mac\SKILL.md` / **macOS** `/Users/<你的用户名>/.codex/skills/mac/SKILL.md`（当前 Mac：`/Users/stark/.codex/skills/mac/SKILL.md`） | `mac` | `/mac` |

两份文件分别维护，但入口、必读顺序、上下文门禁、路由规则与任务验收口径必须保持一致。通过 Cursor 输入框执行 `/ask-mac`，或在 Codex / Cursor 内 Codex 插件输入 `/mac`，应获得同一任务执行效果。

## 目的

本 skill 是 **MAC 系统问题** 在 Cursor 侧的默认入口，用于在新会话或跨工具切换时把任务拉回 Mac 系统事实与最小必要上下文。

- **恢复项目上下文**：新 chat 优先读取 `~/.codex/skills/mac/MAC系统相关配置.md`，把既有结论、未完成事项、路径与操作记录拉回当前上下文。
- **统一入口行为**：Cursor 输入 `/ask-mac` 与 Cursor 内 Codex 插件输入 `/mac` 时，必读顺序、上下文边界、活跃需求解释、输出口径保持一致。
- **收敛任务范围**：区分硬件/系统问题、维修/回收、Apple 官方信息、VPN/代理/Git 网络、Cursor/Codex 配置、文档更新等场景，按最小必要上下文推进。
- **路由专项能力**：若任务指向其它 ask、command、skill、BMAD、网页读取或图片资源，先补齐依赖文件，再执行。
- **合并待办来源**：除用户输入框外，本文件「当前活跃需求」及 Codex 对照入口 `/mac` 中未注释的「当前活跃需求」条目，均视为本轮须覆盖的验收范围；用户明确裁剪范围时以用户裁剪为准。
- **沉淀可复用结论**：需要长期保留的结论统一更新 `~/.codex/skills/mac/MAC系统相关配置.md`，不要新建零散 Markdown。

## 何时使用

- 用户显式使用 `/ask-mac` 或 `@ask-mac`。
- 用户明确要求恢复 Mac 系统历史、继续受保护待办，或复用既有 VPN/代理/Cursor/Codex 排障状态。
- 单纯提及 macOS、路径或工作区不触发本私有恢复入口；普通独立问题直接按当前事实处理。

## 共享配置与入口路径

| 用途 | Windows | macOS |
|------|---------|--------|
| 唯一 Mac 配置基线 | `%USERPROFILE%\.codex\skills\mac\MAC系统相关配置.md` | `~/.codex/skills/mac/MAC系统相关配置.md` |
| 本 Cursor skill | `%USERPROFILE%\.cursor\skills\ask-mac\SKILL.md` | `/Users/<你的用户名>/.cursor/skills/ask-mac/SKILL.md` |
| Codex 对照 skill | `%USERPROFILE%\.codex\skills\mac\SKILL.md` | `/Users/<你的用户名>/.codex/skills/mac/SKILL.md` |
| ask 模板 | `C:\Users\Stark8964911\.claude\ask\ask.md` | `/Users/stark/.claude/ask/ask.md` |
| Cursor skills 根 | `%USERPROFILE%\.cursor\skills` | `/Users/<你的用户名>/.cursor/skills`（当前 Mac：`/Users/stark/.cursor/skills`） |
| Cursor 应用数据 | `%APPDATA%\Cursor` | `~/Library/Application Support/Cursor` |
| Codex 配置与 skills 根 | `%USERPROFILE%\.codex` | `/Users/<你的用户名>/.codex`（当前 Mac：`/Users/stark/.codex`） |
| Codex 全局规则 | `%USERPROFILE%\.codex\AGENTS.md` | `/Users/<你的用户名>/.codex/AGENTS.md`（当前 Mac：`/Users/stark/.codex/AGENTS.md`） |

两个入口均读取并维护上表的唯一 Mac 配置基线，不依赖当前工作目录。历史仓库只供追溯。若文件缺失，先恢复 Codex 的 mac 技能目录，不在 Cursor 侧创建副本。

## 图片资源路径

本文中的 `![img_xxx.png](img_xxx.png)` 视为与本文件同目录：**Windows** `%USERPROFILE%\.cursor\skills\ask-mac\`；**macOS** `/Users/<你的用户名>/.cursor/skills/ask-mac/`（当前 Mac：`/Users/stark/.cursor/skills/ask-mac/`）。读取图片时须按引用源 `.md` 所在目录精确拼接文件名；读取失败后再搜索，并明确区分「精确路径读取失败」与「搜索未命中」。

## 新会话必读顺序（恢复上下文）

新 chat 或首次进入 Mac 系统任务时，按以下顺序读取；已在当前 chat **实际 Read 成功**的文件可不重复读，但不能只凭文件名、打开标签页、历史摘要或用户粘贴片段假设已加载。

1. **本 skill**：入口目标、路径规则、路由、上下文门禁与「当前活跃需求」。
2. **Codex 对照 skill（存在则读）**：**Windows** `%USERPROFILE%\.codex\skills\mac\SKILL.md` / **macOS** `/Users/<你的用户名>/.codex/skills/mac/SKILL.md`，用于核对 `/ask-mac` 与 `/mac` 的必读顺序、上下文门禁与活跃需求解释是否一致。
3. **ask 模板**：**Windows** `C:\Users\Stark8964911\.claude\ask\ask.md` / **macOS** `/Users/stark/.claude/ask/ask.md`。
4. **唯一 Mac 配置基线**：按上表读取 `~/.codex/skills/mac/MAC系统相关配置.md`。先看相关章节和最近的验证记录，区分历史记录和现场运行状态。
5. **现场证据**：按任务核对目标设备、实际配置、日志与用户指定的项目规则。
6. **任务直接相关文件与素材**：用户输入框或两侧「当前活跃需求」引用的截图、网页、票据、命令输出、配置文件、日志文件、同目录图片。
7. **最新外部事实**：维修政策、Apple 官方说明、回收平台规则、门店营业信息、价格、工具文档、网络服务状态等可能变化的信息，必须基于当天联网核对后再下结论。

若精确路径读取失败，先说明失败路径，再按最小可用上下文继续，或请用户附上对应文件。

## 当前 chat 上下文加载门禁（必读）

- **入口恢复自检**：通过 `/ask-mac` 进入后，执行任务前须已实际读取本 `SKILL.md`、Codex 对照 `SKILL.md`、ask 模板、`~/.codex/skills/mac/MAC系统相关配置.md` 或已明确缺失。
- **双入口一致性自检**：若 `/ask-mac` 与 `/mac` 的路径表、必读顺序、路由或活跃需求解释出现冲突，以更具体、更新且更贴近当前工作区的条目为准，并在最终回复说明取舍。
- **活跃需求合并**：把用户输入框任务、本 Cursor skill 与 Codex 对照 skill 的「当前活跃需求」未注释条目合并为本轮验收范围；用户明确裁剪范围时，以用户裁剪为准。
- **任务相关文件自检**：列出本步必须依赖的文件或素材（截图、网页、日志、配置、解决方案章节、命令输出等），逐项判断是否已在当前 chat 读取；未读则先按精确路径读取。
- **子 skill 自检**：下一步若执行任意其它 skill（含 `bmad-*`、`code-review`、`init-project`、`ask-cursor` 等）、ask、command、BMAD 工作流或专项模板，须判断当前 chat 是否已读取该 skill 的 `SKILL.md` 及其要求的 `workflow.md` / `checklist.md` / `reference.md` 等；缺一则按 **Windows** `%USERPROFILE%\.cursor\skills\<id>\` / **macOS** `/Users/<你的用户名>/.cursor/skills/<id>/` 或对应 Codex skill 精确补读后再执行。
- **BMAD 硬门禁**：执行任意 `bmad-<identifier>` 前，必须先 `ReadFile` 对应 `SKILL.md` 及同目录依赖文件。
- **图片门禁**：任务引用 skill、ask、command、rule 或项目文档中的图片时，先精确路径读图，再推理；读取失败后再搜索，并明确区分「精确路径读取失败」与「搜索未命中」。
- **网页读取门禁**：用户要求读取网页、当前浏览器页面、dashboard、billing、usage、spending 等页面时，优先按全局规则检查并使用可用的 `chrome-devtools --autoConnect`；不可用时说明缺口和最小排查步骤。
- **任务结束汇报**：最终回复须列出「当前 chat 已加载的关键文件」与「本轮新增读取/加载的文件」；只列对判断、修改或验证有实际影响的项。

## 路由规则（关联 skills / 子任务）

名称通常对应 **Windows** `%USERPROFILE%\.cursor\skills` / **macOS** `/Users/<你的用户名>/.cursor/skills` 或 **Windows** `%USERPROFILE%\.codex\skills` / **macOS** `/Users/<你的用户名>/.codex/skills` 下目录。路由到某 skill 后，必须按上文「子 skill 自检」补读该 skill 全文及依赖后再执行。

| 场景 | 推荐入口 |
|------|----------|
| Cursor 设置、插件、MCP、Rules、Codex 插件行为 | `ask-cursor`、Codex 侧 `/codex` |
| Codex 用户目录、`AGENTS.md`、`config.toml`、skills 维护 | Codex 侧 `/codex` |
| 初次整理某个业务仓库项目规则 | `init-project` / Codex 侧 `initProject` |
| 需要浏览器自动化读取页面 | `chrome-devtools` 可用时按全局 MCP 规则执行 |
| 代码审查或专项工作流 | 对应 `code-review` / `bmad-*`，先补读 skill 及依赖 |

## 网络与代理复核

按共享基线的「网络、双 VPN 与代理分层」与「快速复核（网络及 PS5）」定位。先核对当前网络服务、代理监听、有效路由与应用配置，再分别验证公网、内网、Git 和目标应用。旧版本的端口、VPN 状态和签名结果仅供定位。不要修改已签名应用包。长期变更只写回共享基线。

## 执行工作流

1. 确认当前工作区或用户指定路径，并用双平台路径表理解当前机器路径。
2. 按「新会话必读顺序」与「上下文加载门禁」拉取最小有用上下文。
3. 识别请求形态，并合并用户输入框、本 Cursor skill 与 Codex 对照 skill 的「当前活跃需求」未注释条目为验收清单。
4. 判断任务类型：Mac 硬件/系统、维修/回收、Apple 官方政策、VPN/代理/Git 网络、Cursor/Codex 配置、网页读取、文档沉淀。
5. 扩大范围前，先指向最相关的文件或 skill；需子 skill、BMAD、图片、网页或模板时，先补读依赖。
6. 依赖最新外部事实时先联网查证，再给判断；输出中区分用户材料事实、联网核验事实、归纳建议与风险判断。
7. 将可复用且已验证的结论更新到共享基线的对应章节，避免重复维护。

## 输出约定

- 对用户：**简体中文**（除非用户要求其他语言）。
- 路径、命令、型号、平台名、配置键保持原文。
- 涉及价格、门店、回收规则、维修政策、官方说明、工具能力时，注明结论基于当日可核验信息。
- 不把经验判断写成无条件事实；区分「用户材料直接支持」「联网核验」「我的判断/建议」。
- 不把截图文字摘要替代截图读取；读图失败必须明确说明精确路径读取结果。
- 涉及配置变更时，提醒需要的重启、重载或验证动作。
- **任务结束**：必须包含「当前 chat 已加载的关键文件」「本轮新增读取/加载的文件」。

## 边界

- 不把第三方平台旧报价、旧规则写成长期稳定事实。
- 不在未查证时断言某家维修店、回收平台或网络服务一定可靠/最划算。
- 不新建额外 `.md` 文档，除非用户明确要求。
- 不向 skill、解决方案文档或对话写入真实密钥、Cookie、token、私钥；敏感配置用占位符。
- 不擅自执行高风险系统改动；需要影响全局网络、证书、登录态或账户安全时，先给出可回滚步骤与验证方式。

## 当前活跃需求(不要修改这部分的子内容)
<!-- - 帮我把当前项目的代码push到远程仓库 -->
