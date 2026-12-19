---
name: ask-csx-web-react
description: >-
  csx-web-react 的 Cursor 私有恢复与专项路由入口。仅在用户显式使用
  /ask-csx-web-react 或 @ask-csx-web-react，或明确要求继续受保护待办、恢复私有需求/
  Figma/ClickUp 索引、估时、外部阻塞与旧 csx-web 跨仓协作时使用。每个新 chat 先调用
  本入口；随后强制读取 Codex 对口 Skill 同目录 AGENTS.md 作为共享仓库规则。
---

# ask-csx-web-react private recovery

## 调用策略与边界

- 激活本 Skill 后，先完整读取本 `SKILL.md`，再立即完整读取 `$HOME/.codex/skills/csx-web-react/AGENTS.md`（Windows：`%USERPROFILE%\.codex\skills\csx-web-react\AGENTS.md`）；读取失败时停止项目实现并报告精确路径，不得跳过。
- 每个新 chat 先显式调用本入口，再从共享 `AGENTS.md`、当前源码与聚焦测试开始普通实现、排障、审查和测试；项目根不维护第二份 `AGENTS.md`。
- 本 chat 首次激活时，在主任务前执行共享 `AGENTS.md` 的 “First-chat structural drift gate”；发现重大冲突时立即完整读取并执行 macOS `$HOME/.cursor/skills/init-project/SKILL.md` / Windows `%USERPROFILE%\.cursor\skills\init-project\SKILL.md`，刷新后重新读取共享 `AGENTS.md` 并继续原任务，不要求用户再次输入 `/init-project`。
- 本 Skill 只补充无法安全放进仓库的受保护待办、私有需求索引、外部阻塞和跨仓路由。
- 用户给出具体任务时，该任务优先；只有仅调用入口或明确要求“继续”时，才解析未注释待办。
- 普通一次性任务优先在新 chat 第一条消息中同时写 `/ask-csx-web-react` 和任务正文；只有需要跨 chat、跨设备或长周期恢复时，才把任务放入本文件受保护区后仅输入入口词继续。
- Cursor 入口 `/ask-csx-web-react` 与 Codex 显式入口 `$csx-web-react` 保持事实优先级和授权边界一致，但不复制客户端专属说明。

## 路径与事实优先级

- 项目根：macOS `$HOME/Desktop/work/csx-web-react`；Windows `D:\work\csx-web-react`。
- 旧 Vue 仓库：macOS `$HOME/Desktop/work/csx-web`；Windows `D:\work\csx-web`。
- Codex 对照入口：macOS `$HOME/.codex/skills/csx-web-react/SKILL.md`；Windows `%USERPROFILE%\.codex\skills\csx-web-react\SKILL.md`。
- 私有需求与外部问题：Codex 对照目录中的 `CSX顯示屏配置技术文档.md`。
- 私有阶段与阻塞：仅在继续待办或阶段判断时读取 Codex 对照目录中的 `references/recovery-state.md`。

冲突按以下优先级处理：

1. 当前源码、聚焦测试、真实 DOM / Network / API 响应和当前 Git 状态。
2. Codex 对口 Skill 同目录 `AGENTS.md`、`package.json`、`next.config.ts` 与相关 `README.md` 章节。
3. 用户本轮需求来源或负责人最新确认。
4. 按需读取的私有技术文档与恢复快照。
5. 本文件受保护区块中的历史兼容待办。

## 执行工作流

1. 先判断本轮是具体任务还是“继续项目”类恢复请求；具体任务不得被无关待办覆盖。
2. 读取 Codex 对口 Skill 同目录 `AGENTS.md` 和任务直接相关文件；不要通读 README、私有技术文档或历史附件。
3. 仅在任务依赖 ClickUp / PRD / Figma 索引、范围、估时、负责人回复或外部问题草稿时读取私有技术文档。
4. 仅在继续待办、判断当前阶段或处理外部阻塞时读取恢复快照或 Codex 对照入口。
5. 修改旧 Vue 仓库前读取 `ask-csx-web`；执行 BMAD 或其它专项 Skill 前完整读取其入口与必需依赖。
6. Figma 节点任务先用 Figma MCP 读取节点事实；API 可由真实页面触发时先读 Network 实际请求与响应。
7. 代码任务依次完成仓库实现、聚焦测试，再更新项目目录外的材料；若本次任务改变稳定架构、命令工作流或仓库边界，最后自动最小更新 Codex 对口目录 `AGENTS.md`，否则不全仓扫描或改写规则。
8. 最终明确区分静态校验、本地运行证据、部署结果和外部负责人确认，不扩大成功范围。

## 文档维护

- Codex 对口 Skill 同目录 `AGENTS.md` 保存稳定项目约束；`package.json` 和 README 保存工程、命令、构建与部署事实。
- 别人合并进来的大规模结构变化使用 Cursor `/init-project` 做一次完整刷新；不得创建仓库根 `AGENTS.md` 或 `.cursor/rules/project-context.mdc`。
- `references/recovery-state.md` 只保存不能从源码恢复的当前阶段、外部阻塞和最小下一步；实质变化时直接替换，不按 chat 追加流水。
- 私有技术文档只保存需求来源、设计索引、范围/估时边界和外部问题；没有这些变化时不更新。
- 不把可从源码、测试或 Git 恢复的业务规则、字段、默认值、测试数量和修复过程复制进私有材料。
- “最新待继续问题（不要修改这部分的子内容）”由用户维护，除非用户明确授权，否则保持标题、位置和子内容原文。

## 叫号大屏分辨率

公开叫号页 `tvScreenNew` 的字体和间距按设计稿比例跟随容器，不按 `devicePixelRatio` 放大。

- 设计稿：竖屏 768×1366，横屏 1280×720。在这个尺寸上，字号、叫号数字、头像和间距等于设计稿像素。
- 小于设计稿：缩小到现有 CSS 下限。到达最小画布（竖屏 500×765，横屏 833×403）后停止再缩小，由文档滚动条承接，不裁切、不重叠。横屏下限按竖屏下限相对设计稿的比例计算：1280×(500/768)、720×(765/1366)。
- 大于设计稿：包括竖屏 1080×1920、竖屏 4K 2160×3840、横屏 1920×1080、横屏 4K 3840×2160，字号、叫号数字、头像、间距和横屏队列栏高度继续按同一比例变大，保持和设计稿相同的屏幕占比。禁止再用 `clamp()` 上限把它们锁在设计稿像素。
- 只作用于公开叫号页。管理页保持桌面框架和最小画布，不按这套规则放大。
- 观看距离导致叫号数字仍偏小，是单独的产品决定，不在这套比例规则里自行加大。

## 最新待继续问题（不要修改这部分的子内容）
- 我负责当前项目的前端开发,不负责 后端API 和 部署运维的开发;
<!-- - 找到 Chrome 浏览器里打开的 ` ` 页面  对应在当前项目里的文件, -->
<!-- - 点击 http://localhost:3000/display-screen-config/SelfServiceVerticalScreen/  页面的 图 1 区域后, 进入 https://www.figma.com/design/AyPRoZwzHOn1IkXlz1WYTC/CSX?node-id=25136-8752&m=dev  这个 医生选择的 页面, 页面每次加载后以及页面里 每隔 5 秒, 都要请求 api/AppointmentQueueData/GetCallNumberScreenPageSettingAsync 和 api/AppointmentQueueData/GetQueueNewPatientListAsync ; 其中 如图 ![img_200659.png](img_200659.png) 组件复用 http://localhost:3000/display-screen-config/SelfServiceVerticalScreen/  页面的通用组件,  如图 ![img_200659.png](img_200659.png) 组件里的子组件的显示逻辑, 根据 api/AppointmentQueueData/GetCallNumberScreenPageSettingAsync  返回的数据决定 ;这个新页面的 背景的显示逻辑 和 http://localhost:3000/display-screen-config/SelfServiceVerticalScreen/  页面 一致; -->
<!-- - 借鉴`/Users/stark/.codex/skills/csx-web-react/SKILL.md`和当前项目状态,更新当前skill -->
<!-- - 新 chat 执行 `/csx-web-react` 后，先执行用户输入框里的具体任务；没有具体任务时，根据项目配置和源码恢复最小必要上下文 -->
<!-- - 为什么 skill里还有类似如图这种带日期的聊天流水内容? 把 skill 和技术文档以及`/Users/stark/Desktop/work/csx-web-react/README.md`里 的 和 `2026` 相关的带日期的聊天流水内容沉淀成 既定事实,以后不要再新增 对话流水内容 -->
<!-- - 你本地启动当前项目在`旧csx`系统的dev(http://192.168.99.29:8083)环境 -->
<!-- - 你本地启动当前项目在`旧csx`系统的poc环境,请求`https://poc.demo.clinicsolution.hk/api/` -->
<!-- -你本地启动当前项目在`旧csx`系统的prod环境 ,访问 sfsc3051 这个租户的页面 ,请求`https://sfsc3051.clinicsolution.hk/api`-->
<!-- - 你重新本地启动当前项目在`csx-K8`系统的dev(也是poc)环境 ,请求 `https://api-poc.clinicsolution.hk/api` -->
<!-- - 精简优化技术文档和`README.md`,技术文档只保留项目里已经做过的所有需求的已经沉淀的事实,而`README.md`只保留和具体需求无关的通用的项目配置和事实规则 -->
- 同时本地启动 深圳办公室内网的 `192.168.99.29` 环境的 `csx-web`项目和 `csx-web-react` 项目 : 你先确认深圳办公室 VPN 已连接、`192.168.99.29` 实际走 `ppp0`，并确认 `http://192.168.99.29:8083/ui/index.html#/login` 和 `[GetAppSettingsAsync](http://192.168.99.29:8083/api/CsxVersion/GetAppSettingsAsync)` 可访问；然后停止仅属于本次`csx-web`和`csx-web-react`两个项目的旧本地开发进程，重新用 Node 14.20.0 启动 `/Users/stark/Desktop/work/csx-web` 在旧 `csx` 系统的内网 dev (`http://192.168.99.29:8083`) 环境：使用 `PORT=1024`，明确把 webpack `/api/**` 代理目标设为 `http://192.168.99.29:8083`，打开 `http://localhost:1024/#/login`，通过浏览器 Network 验证浏览器请求为同源 `http://localhost:1024/api/**`，并由本地 webpack 代理最终转发到 `http://192.168.99.29:8083/api/**`。成功后重新启动 `/Users/stark/Desktop/work/csx-web-react` 在旧 `csx` 系统的内网 dev (`http://192.168.99.29:8083`) 环境，运行态必须使用 `NEXT_PUBLIC_CSX_SYSTEM=csx`、`NEXT_PUBLIC_CSX_ENV=dev`，打开 `http://localhost:3000/display-screen-config/`；通过本地 `127.0.0.1:3100` API 代理把 `/api/**` 最终转发到 `http://192.168.99.29:8083/api/**`，并把上游 `Origin/Referer` 保持为 29 旧 CSX 站点。如果现有代理脚本仍硬编码 `csx-k8/poc`，先做最小且向后兼容的参数化，不能直接以错误环境启动，也不能影响旧 `csx` POC/Prod 或 `csx-k8` 的已有配置。最终必须用浏览器 Network 和实际响应证明两个本地项目请求的都是 29 内网 dev API，不能只依据端口监听、环境变量或启动日志判断；不得出现 Dev Tunnel、`poc.demo.clinicsolution.hk`、`api-poc.clinicsolution.hk` 或 Prod API。
<!-- - 横屏时,  http://localhost:3000/display-screen-config/tvScreenNew/?clinicCode=ClinicB&deviceId=2fd385ab-f154-41de-898a-36256d29b1e5  页面的 UI 应该根据 浏览器窗口尺寸动态的缩放, 可借鉴 竖屏状态的 缩放规则; 目前的问题是 , 如果 把 浏览器 窗口 缩小到如图 ![img_223521.png](img_223521.png) , 此时 横屏状态的 UI 会显示不下,被裁剪; 而竖屏状态 如图 ![img_223752.png](img_223752.png) 的 缩放就没问题, 而且 竖屏时 浏览器 右侧和底部也会出现 滚动条, 页面也可以 上下左右滚动;  请 优化 横屏, 不要造成 浏览器窄窗口里横屏卡片被裁切成 如图 ![img_223521.png](img_223521.png) 这种情况 ，要保证 和 竖屏一样会整体缩小到一定程度后不再缩小并出现滚动条;  -->
<!-- - 如果 chrome 浏览器打开的  /Users/stark/Desktop/work/csx-web-react/src/features/display-screen/DisplayScreenPage.tsx 页面是 竖屏状态; 显示医生轮播时, 改成暂时只显示  http://127.0.0.1:3100/api/AppointmentQueueData/GetQueueNewPatientListAsync?clinicCode=0-Doctor+Lee&pageIndex=1&pageSize=1000 API 返回的 前7个医生;你的改动不要影响横屏状态的已有布局; 只需要影响竖屏状态下一共只有 7 位或 7 位以上 医生时的布局;   -->
<!-- - 如果 chrome 浏览器打开的  /Users/stark/Desktop/work/csx-web-react/src/features/display-screen/DisplayScreenPage.tsx 页面是 横屏状态;显示医生轮播时, 改成暂时只显示  http://127.0.0.1:3100/api/AppointmentQueueData/GetQueueNewPatientListAsync?clinicCode=0-Doctor+Lee&pageIndex=1&pageSize=1000  API 返回的 前5个医生;你的改动不要影响竖屏状态的已有布局; 只需要影响横屏状态下一共只有5-6个医生时的布局;   -->
<!-- - chrome 浏览器打开的 /Users/stark/Desktop/work/csx-web-react/src/features/display-screen/DisplayScreenPage.tsx 页面不管是竖屏还是横屏状态, 医生轮播区域里不管 是 一人版式, 还是 两人版式, 四人版式,六人版式,或者 八人版式 , 每个白 card里显示的 '等候叫號' 都改成 显示 '-' ,样式沿用 '等候叫號'字体的样式 -->
- 大屏需求相关:
    <!-- - 我访问了`http://192.168.99.29:8083/display-screen-config/tvScreenNew/?clinicCode=ClinicB` -->
    <!-- - 我访问了 `http://localhost:3000/display-screen-config/tvScreenNew/?clinicCode=TESTCLINIC` -->
    <!-- - 我访问了 mock页面 `http://localhost:3000/display-screen-config/tvScreenNew/?mock=1&doctors=2` -->
    <!-- - 我访问了 `http://localhost:3000/display-screen-config/tvScreenNew/?clinicCode=TES`页面 -->
    <!-- - 我访问了`https://csx-poc.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode=TES` -->
    <!-- - 再帮我验证下目前页面加载逻辑是否是:
        - 页面加载后先请求一次`https://poc.demo.clinicsolution.hk/api/AppointmentQueueData/GetClincInfoAsync`和`https://poc.demo.clinicsolution.hk/api/AppointmentQueueData/GetQueueNewPatientListAsync?clinicCode=TESTCLINIC&pageIndex=1&pageSize=1000`API;
        - 第一轮请求完这2个API之后,每5秒再请求一轮`GetClincInfoAsync`和`GetQueueNewPatientListAsync`这2个API
        - 针对`GetClincInfoAsync`api,判断最新返回的数据是否和上次返回的数据的所有字段的值一致(不仅要比较每条数据对象的第一层的字段的值,还有比较子对象里的数据,也就是深度比较);如果不一致,就根据最新的某个字段的值是否变化更新页面的![img_164400.png](img_164400.png)区域或重新轮播![img_164415.png](img_164415.png)视频区域;
        - 针对`GetQueueNewPatientListAsync`API,判断最新请求的API返回的item数组的每条数据的顺序是否和上次这个API返回的item数组的每条数据的循序一致,并且每条数据的每个字段的值(不仅要比较每条数据对象的第一层的字段的值,还要比较子对象里的数据,也就是深度比较)是否和上次这个API返回的item数组的每条数据的每个字段的值一致,并且医生数量是否一致;如果都一致,就继续轮询显示;如果不一致,就根据最新这个API返回的数据刷新如图![img_105124.png](img_105124.png)红框处的医生轮播区域,重新轮询显示医生(![img_154503.png](img_154503.png)进度条记得重置;重新轮播的原因是`如果有10条数据,当前轮播到了第3条,改了第9条数据的某个字段,比如医生头像或简介,此时如果不重新轮播,本轮轮播到第9条数据时,就不会显示最新修改后的简介或其它字段;不能每页请求2条数据,因为轮播页面不能固定显示2个医生,可能4个,可能3个`),重新计算總排隊人數的值;轮询显示完所有医生后, 不再需要重新请求这2个API,只需要重新根据现有数据重新轮播;视频区域二维码的更新逻辑不变;
        - 如图![img_105204.png](img_105204.png)红框是叫号区,此处显示数据的更新逻辑只依赖`GetQueueNewPatientListAsync`返回的`latestCallNumberDoctorProfile`对象和上一次返回的`latestCallNumberDoctorProfile`对象进行深度对比之后是否变化;`latestCallNumberDoctorProfile`对象为null或者没有此字段时,整个叫号区不显示内容,只占位显示 -->
    <!-- - ![img_231652.png](img_231652.png),![img_231700.png](img_231700.png),![img_231709.png](img_231709.png),![img_231724.png](img_231724.png),![img_231736.png](img_231736.png),这几个区域的高度目前是根据当前浏览器显示区域的高度的百分比算的
          诊所栏：6.47%
          等待队列栏：5.06%
          医生区：60.47%
          媒体区：28%
          是否正确? -->
- 顯示屏配置需求 相关:
    <!-- - 点击 旧csx系统的`https://poc.demo.clinicsolution.hk/ui/index.html#/ManagementSettings/ProgramSettings` 页面里的 ![img_151956.png](img_151956.png)红框后,  浏览器会打开一个新标签, 打开类似![img_152016.png](img_152016.png)这种页面; 新标签的页面需要创建的一个新的react的项目(技术栈可借鉴 `/Users/stark/Desktop/work/MyStartupProject1`项目) ,新项目可以当做当前项目的react版本,API环境和当前项目一致,可以把 `/Users/<你的用户名>/Desktop/work/csx-display-screen-config` 项目 的名称就成 `csx-web-react`,然后作为这个新项目,然后把技术栈更新到和`/Users/stark/Desktop/work/MyStartupProject1`项目一致,新项目的PRD 是 `https://hmolwpux55nnq.ok.kimi.link/#/displays`,你用 chrome_devtools 读取,然后 新项目里的左侧菜单栏里只显示 `程序设定-显示屏配置`页面;也就是点击 当前项目的`https://poc.demo.clinicsolution.hk/ui/index.html#/ManagementSettings/ProgramSettings` 页面里的 ![img_151956.png](img_151956.png)红框后,浏览器打开新标签,跳转到新项目的`程序设定-显示屏配置`页面  -->
- 运维部署相关:
  - 旧csx系统:
    - 内网 `192.168.99.29` dev 环境: 
      <!-- - 把 csx-web-react 当前分支部署到旧 csx 内网 dev `http://192.168.99.29:8083`。仅当用户明确要求执行本流程时才做；只调用入口或“继续”时不要自动推送、不要触发 Pipeline、不要在 Jenkins 点发布。
        - 29 不交给 release owner。顺序固定为两步：先让本仓库当前分支覆盖固定 zip，再自己打开 `http://192.168.99.29:8080/job/CSX/job/CSX-WEB-DEV/` 重新构建。不手工 build `dist/`，不打前后端合包，不直接改服务器目录。不跑 `custom: build-old-csx-prod-artifact`、`custom: deploy-to-dev`、`custom: deploy-to-prod`。不要为 29 把当前分支 merge 到 `main`，也不要把 `192.168.99.29:8083` 写进前端。这次没有改 `csx-web` 时，不要为了这次发布去 merge `csx-web` 的分支。
        - 第一步：提交并推送本仓库当前分支。本地未提交或未推送的改动不会进产物。到 `https://bitbucket.org/healshealthcare/csx-web-react/pipelines` Run pipeline，Branch 选当前远端分支，Pipeline 选 `custom: build-old-csx-poc-artifact`。该 step 执行 `pnpm run build:poc`（`NEXT_PUBLIC_CSX_SYSTEM=csx`、`NEXT_PUBLIC_CSX_ENV=poc`），把 `out/` 打成顶层只有 `display-screen-config/**` 的 zip，并覆盖 `https://api.bitbucket.org/2.0/repositories/healshealthcare/csx-web-react/downloads/csx-web-react-old-poc-main-latest.zip`。文件名里的 main 不表示源码来自 `main`。立刻记下 Pipeline build number、真实分支和完整 commit。这次上传会覆盖 Dev Tunnel 与 POC 共用的固定 zip，不要拿它去更新公网 POC 或 Prod。包内至少要有 `display-screen-config/tvScreenNew/index.html`、`display-screen-config/_next/**`、`display-screen-config/display/**`，根上不能有 `index.html`、`weboffice.html`、`static/**`。
        - 第二步：zip 已覆盖后，自己打开 内网 29 环境 的 Jenkins (heals/Heals) :`http://192.168.99.29:8080/job/CSX/job/CSX-WEB-DEV/` 重新构建。按 `#551` 的脚本，这个 job 只拉取 `https://bitbucket.org/healshealthcare/csx-web.git` 的 `*/dev`分支，执行 `npm install & npm run build:dev`，删掉 `E:\publish\CSX_6\CSXWeb\static` 后把 Vue `dist\*.*` 复制到 `E:\publish\CSX_6\CSXWeb\`；接着删除 `E:\publish\CSX_6\CSXWeb\display-screen-config`，下载第一步那个固定 latest zip，校验包内有 `display-screen-config/tvScreenNew/index.html`，再解压到同一目录。它不读取本仓库当前分支。未先跑成功第一步就重跑 Jenkins 时，29 上的 React 仍是 Downloads 里当时的旧 zip。`https://lj3cs48f-8083.jpe1.devtunnels.ms` 只是同一 29 站点的外网入口，不是另一次发布。
        - 第三步：Jenkins 成功后打开 `http://192.168.99.29:8083/ui/index.html#/ManagementSettings/ProgramSettings`,然后 从 显示屏配置 入口进入到 `http://192.168.99.29:8083/display-screen-config/tvScreenNew/?clinicCode={clinicCode}&deviceId={deviceId}`。Network 里 HTML、`_next`、`display/**` 和业务 `/api/**` 都必须来自 `http://192.168.99.29:8083`，且静态文件对得上第一步的 build number 和 commit。管理列表 `http://192.168.99.29:8083/display-screen-config/management-settings/program-settings/display-screen-config/` 需要旧 CSX 登录态。不带 `index.html` 的管理目录 404、显式 `index.html` 却 200，仍是宿主 default document 缺口。不要改 csx-k8 或旧 csx 公网 POC/Prod 的已有配置。 -->
      
      <!-- - 当前项目的大屏页面在旧csx系统的prod环境的域名比如是`https://sfsc3051.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode=SFSC`
        - 为什么页面里还请求了`GetDoctorProfilePictureAsync`API, 页面明显不是最新的代码构建的包;不现在不知道运维是否部署了如图![img_110407.png](img_110407.png)后端给他的合包,因为运维不回复;最新的前后端合包里的前端的构建zip下载解压到了`/Users/stark/Downloads/display-screen-config`,你确认下前端构建的包是否有问题 -->
      <!-- - 我把 `/Users/stark/.codex/skills/csx-web-react/CSX顯示屏配置技术文档.md` 的 `686` 行开始的 问题发给后端开发人员后, 他回复:  -->
      <!-- - 我把 `/Users/stark/.codex/skills/csx-web-react/CSX顯示屏配置技术文档.md` 的 723 行开始的 问题发给运维开发人员后, 他回复:  -->
      <!-- - 你不要完全按他们的回复方案做,需要判断他们的回复是否符合事实;如果不对的地方,需要在新问题里给他解释 -->
      <!-- - 根据当前项目的状态和`csx-web`项目的源码,以及当前chat的上下文里你已经知道的内容,从当前项目的前端开发人员的视角,总结并执行当前项目前端能做的所有任务,再用中文更新技术文档里旧`csx`系统poc环境部署相关的问题(先包含当前项目已经做了哪些),再包括给`csx-web`项目的前端开发人员Nina的问题,给后端开发人员的问题,以及给运维的问题;然后告诉我当前阶段需要发给哪些人,从第几行开始复制给他们; -->
        <!-- - 你的改动不要影响已经在csx-k8系统的dev环境部署好了的'https://csx-poc.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode={clinicCode}' 域名
        - 你的改动和给后端人员和运维的建议,尽量不要给运维添加工作量,他很忙
        - 在你给的方案里尽量表现出不需要运维做任何改动的文案
        - 你的最新问题里需要包含前端需要的操作流程和后端需要的操作流程 -->
      <!-- - 根据项目最新状态和技术文档,以及后端的打包文档(/Users/stark/Desktop/work/csx-web-react/doc/csx打包 2.docx),帮我在`/Users/stark/Desktop/work/csx-web-react/README.md`里总结出,把当前项目部署到旧`csx`系统的poc环境的过程中,前端配置了什么(包括项目里的配置和`https://bitbucket.org/healshealthcare/csx-web-react/`里的配置以及其他地方的配置),后端配置了什么,运维配置了什么;这样如果以后部署到旧csx系统的prod环境时,可以借鉴 -->
  - csx-k8系统:
      <!-- - 目前当前项目已经部署到了旧csx系统的poc和prod环境,页面域名分别是`https://poc.demo.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode=TESTCLINIC`和`https://sfsc3051.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode=SFSC`(sfsc3051是商户号) -->
      <!-- - 之前也部署到了csx-k8系统的dev环境,页面是`https://csx-poc.clinicsolution.hk/display-screen-config/tvScreenNew/?clinicCode=TES`,之前能访问, 现在无法访问,你检查下是当前项目的配置问题还是运维的问题;csx-k8系统的dev环境的最新的前端构建在`https://bitbucket.org/healshealthcare/csx-web-react/pipelines/results/94/steps/%7Bcf55c738-d609-4d46-aec8-81c81d991779%7D` -->
      <!-- - 现在需要进行csx-k8系统的prod环境的部署 -->
      <!-- - 根据当前项目的状态,`csx-web`项目的源码,`https://bitbucket.org/healshealthcare/csx-web-react/pipelines`的已有配置,以及当前chat的上下文里你已经知道的内容,从当前项目的前端开发人员的视角,先执行当前项目前端能做的所有关于csx-k8系统的prod环境的部署的任务,再用中文更新技术文档里问运维的关于`csx-8`系统prod环境部署相关的问题,问题里先包含当前项目前端已经做了哪些,再包括给运维的问题;然后告诉我从第几行开始复制给他们; -->
        <!-- - 你的改动不要影响旧csx系统已经部署好的poc和prod环境的配置 -->
    <!-- - 我把 `/Users/stark/.codex/skills/csx-web-react/CSX顯示屏配置技术文档.md` 的 792 行开始的问题发给运维后, 他回复 ``; -->
      <!-- - 根据项目最新状态和技术文档,帮我在`/Users/stark/Desktop/work/csx-web-react/README.md`里总结出,把当前项目部署到`csx-k8`系统的dev环境的过程中,前端配置了什么(包括项目里的配置和`https://bitbucket.org/healshealthcare/csx-web-react/`里的配置以及其他地方的配置),运维配置了什么;这样如果以后部署到csx-k8系统的prod环境时,可以借鉴 -->
- figma 相关:
  - 别忘了`csx-web-react`项目的所有页面的布局都需要响应式布局,需要适配不同大小和分辨率的浏览器和显示设备,避免出现某个UI元素显示不下或者被截断的情况,所有字体、图片,svg等HTML的UI元素都需要基于 Figma 基准的 CSS 变量 + clamp()，桌面仍贴近 Figma，小屏自动收缩字体大小或者svg/图片大小; 针对`DisplayScreenPage.tsx`页面,竖屏状态时, 当浏览器窗口的宽高缩小到比  https://www.figma.com/design/AyPRoZwzHOn1IkXlz1WYTC/CSX?node-id=24621-289670&m=dev 的画布的宽高的一半还小以后, 页面的 UI 元素不要再缩小,而是需要像如图![img_085605.png](img_085605.png)一样在浏览器边缘出现上下左右滚动条, 横屏状态时, 当浏览器窗口的宽高缩小到比  https://www.figma.com/design/AyPRoZwzHOn1IkXlz1WYTC/CSX?node-id=24621-288908&m=dev 的画布的宽高的一半还小以后, 页面的 UI 元素不要再缩小,而是需要像如图![img_085605.png](img_085605.png)一样在浏览器边缘出现上下左右滚动条  ; 高分辨率的大屏则根据计算放大字体大小或者svg/图片大小，避免溢出或显示不下被截断的情况。也就是用响应式 CSS 变量和 clamp() 随浏览器尺寸和不同分辨率进行适配。避免把任意HTML UI元素的样式写成固定`px` ;
  - 如果我让你读取 某个 Figma URL 的节点数据和所有子节点数据 来进行布局时,请保证 你的设计实现 要和当前项目代码风格一致,你要匹配当前项目的代码风格（命名规范、目录组织、import 顺序等）,项目结构和技术栈,尽量复用当前项目中已有的公共组件和工具函数,尽量使用当前项目里一致的样式方案（Tailwind CSS / 现有本地组件等）
   <!-- - 把当前项目的页面的布局改成响应式布局的样式,适配不同大小和分辨率的浏览器,避免出现某个元素显示不下或者被截断的情况,外层如图![img_161601.png](img_161601.png)![img_161613.png](img_161613.png)![img_161622.png](img_161622.png)![img_161629.png](img_161629.png) 这4 个大区高度继续等比例匹配 Figma；区内所有容易溢出的字体、头像、卡片、二维码等用响应式 CSS 变量和 clamp() 随浏览器尺寸适配。也就是说不是压缩某个大区，而是在对应大区内部自适应。 -->
  <!-- - 使用当前Mac系统的cursor里的codex插件的`figma`mcp拿到 `https://www.figma.com/design/R2iu3VINGNezIvRMdUjucV/CSX?node-id=17462-134442&m=dev` 这个 Figma 节点数据 -->
  <!-- -  在 `/Users/<你的用户名>/Desktop/work/RN/csx-mobile/src/pages/Diagnosis/DiagnosisPage.tsx` 页面 的 `2018` 行 ,设计实现 和当前项目代码风格一致的 组件 -->
  <!-- - 要求：
    - 匹配当前项目的代码风格（命名规范、目录组织、import 顺序等）,项目结构和技术栈
    - 复用当前项目中已有的公共组件和工具函数
    - 使用当前项目里一致的样式方案（Tailwind CSS / 现有本地组件等） -->
