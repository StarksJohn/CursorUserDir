---
name: origin-ci
description: >-
  Origin CI reference (origin.ci.ts, *.ci.md) only when the repo is on Origin
  (origin.cursor.com) or the user explicitly names Origin CI; never use for
  generic CI or GitHub Actions asks.
disable-model-invocation: true
environments:
  - local
  - cloud
---
# Origin CI — author, validate, and troubleshoot workflows

Origin CI runs repository-authored checks on Origin-hosted repositories
(`origin.cursor.com`). Workflows live in `origin.ci.ts` (TypeScript) and
`*.ci.md` (Markdown prompt checks) and run in Linux amd64 sandboxes.

## Committing workflow files

Commit `origin.ci.ts` or `*.ci.md` to the Origin repository with the first
of these that is available to you. Follow your other source-control
instructions about which of these you may use.

1. A checkout of the repository that you already have and are allowed to
   commit from: edit the file there, then commit and push it with git. Do not
   clone the repository just to make this change.
2. An Origin tool that is listed for you and can commit files directly: use
   that tool.
3. Otherwise, launch a cloud agent on the Origin repository to write, commit,
   and push the change.

## When Origin CI runs

Origin CI is on by default for most Origin repositories. It can be turned
off for some namespaces or repositories.

- Still author and commit a valid `origin.ci.ts` (and `*.ci.md` if needed).
- If no **Origin CI** check appears after opening a pull request or pushing,
  do not retry in a loop and never claim Origin has no CI. First inspect live
  Origin CI for that repository (see section 5). Read the checks on the pull
  request or commit, and list the repository's Origin CI jobs and runs when
  that tool is available. Then confirm whether the workflow file is on the
  commit that was pushed.
- Then explain the state you observed in terms the user can act on. For
  example: the workflow file is not on that commit; the `on` triggers do not
  match this branch or event; a run is queued; or the **Origin CI** rollup
  failed to compile and its message names the error. Each of these has a fix
  the user or you can make in the repository.
- If Origin CI shows no runs for the repository although the workflow file and
  triggers are correct, say that Origin CI is not starting runs for this
  repository and describe what you saw. Point the user to the pull request's
  **Checks** tab and the repository's **CI** tab on cursor.com. Do not guess
  at a cause you did not observe and do not describe a request process for
  turning Origin CI on.

## 1. Authoring `origin.ci.ts`

Origin CI supplies `@origin/ci` when it evaluates the file, so the repository
does not need to install an npm package. If the repository's `tsconfig.json`
type-checks all `.ts` files, exclude `origin.ci.ts` from `tsconfig.json`.

`origin.ci.ts` is evaluated in a sandboxed TypeScript interpreter with no
network, subprocesses, or environment variables. It may import `@origin/ci`
and relative helper modules (`./shared` -> `shared.ci.ts` or `shared.js`),
not npm packages or another `origin.ci.ts`.

### Minimal example

```ts
import { origin } from "@origin/ci";

origin({
  on: {
    pull_request: { branches: ["main"] },
    push: { branches: ["main"] },
  },
  jobs: {
    test: {
      image: "node:22",
      inputs: ["src/**", "package.json", "pnpm-lock.yaml"],
      // Omit egress when steps download packages from public registries; set
      // egress: { allow: ["<registry-host>"] } to restrict outbound hosts, or
      // egress: { allow: [] } only when steps make no network calls.
      steps: [
        "corepack enable",
        "pnpm install --frozen-lockfile",
        "pnpm test",
      ],
    },
  },
});
```

### Placement and monorepo discovery

- **No root `origin.ci.ts`:** Origin CI discovers nested `<dir>/origin.ci.ts`
  files at or above changed files. Nested job ids are prefixed `<dir>.<key>`
  (for example `apps/web.test`).
- **Root `origin.ci.ts`:** Runs its own `jobs` and loads nested configs only
  when listed in `packages` (for example `packages: ["apps/*/origin.ci.ts"]`
  or `packages: [{ glob: "ci/origin.ci.ts", isolate: true }]` so a broken
  nested file posts its own failing check without failing the whole run).

### Triggers (`on`) and conditional jobs

- Always set `on` explicitly; omitting `on` subscribes to every default
  event, including pushes to every branch.
- Origin starts runs for `pull_request`, `push`, pull request reviews
  (jobs opting in with `runOnReview: true`), and `schedule` (when enabled);
  `merge_group`, `tag`, and `manual` are accepted by the SDK and do not
  start runs.
- `pull_request.branches` matches the base branch; `push.branches` matches
  the pushed ref. Use `**` for multi-segment prefixes (`releases/**`).
  `branchesIgnore`, `paths`, and `pathsIgnore` match repo-root paths.
  `pull_request.actions` supports `opened`, `synchronize`, `reopened`,
  `closed`, and `edited` (base retarget).
- There is no `if` or `when` key on jobs. Pass a function
  `origin((ctx) => ({ ... }))` and add jobs conditionally or in loops for
  matrices using `ctx.event`, `ctx.branch`, `ctx.base`, `ctx.repo`,
  `ctx.paths`, `ctx.headCommit`, `ctx.beforeCommit`, or `exists()` /
  `glob()` from `@origin/ci`.

### Job fields, steps, caching, and artifacts

- **Image / environment:** Omit `image` to use the managed default Ubuntu
  image (with Node on `PATH`). A public Docker Hub tag such as `node:22` is
  pinned to a digest at prepare (and warns `unpinned-image`); use
  `name@sha256:<64 hex>` to pin explicitly. Private images are not supported.
  Or set `agentEnvironment` (mutually exclusive with `image`) to boot from
  a Cloud Agent environment whose saved repos are exactly this repository.
- **Inputs and caching:** `inputs` are globs relative to the config's
  directory (`"**"` always means the whole repo). They are both the path
  filter and the sparse sandbox checkout — undeclared files are not written in
  the sandbox. Declared `inputs` skip runs that touch none of them: leave
  `inputs` out on a root job to run on every change (a nested config without
  `inputs` runs only on changes under its directory), or set `selectOn` —
  for example `selectOn: ["**"]` — for any other job or to trigger on
  different globs than `inputs`. Set
  `reportWhenUnselected: "skipped"` for required checks that do not match a
  diff, and `checkout: { git: false }` when git history is unneeded so the
  action cache hits across commits. Action caching requires declared
  `inputs`, no `alwaysRun: true` or `runOnReview: true`, no
  `agentEnvironment`, no `secrets`, no `egress.tcp`/`oidc`/prompt steps,
  not `kind: "deploy"`, and either `egress: { allow: [] }` or
  `egress: { allow: [...], reproducible: true }`.
- **Steps and shell:** Each string or
  `{ run, shell, env, workingDirectory, timeout, continueOnError }` runs in
  its own non-login `sh -ec` starting at `/workspace` (`workingDirectory`
  is always relative to repo root). `cd` and `export` end with the step;
  files persist. Append `KEY=val` to `"$ORIGIN_CI_ENV"` and bin dirs to
  `"$ORIGIN_CI_PATH"` for later steps. Set `shell: "bash -o pipefail"` when
  bash syntax or pipefail is needed. Install tools under `/tmp` (`/opt` is
  read-only). `CI=true` is set by default. Builtin helpers such as
  `pnpmInstall()`, `pnpmTest()`, `npmCi()`, `cargoTest()`, `goTest()`,
  `pytest()`, and `ruff()` are exported from `@origin/ci`.
- **DAG and outputs:** Use `needs: ["job-or-group"]`, `group`,
  `afterNeeds: "finished"`, and `allowFailure: true`. Pass artifacts with
  `outputs: ["dist/**"]` (or named `outputs: { build: ["dist/**"] }`) on
  the producer and `inputs: [{ from: "build" }]` (or
  `job("build").outputs("build")`) on the consumer.
- **Resources & capabilities:** `platform: { cpu, memory, disk }` defaults to
  2 vCPU, 4 GiB, 32 GiB. `capabilities: ["docker"]` requires repo Docker
  enablement and an image with `dockerd` (for example a pinned `docker:*-dind`).
  Root `concurrency: { group, cancelInProgress }` controls push and review
  runs (new pull request heads always supersede).
- **Rejected or ignored keys:** `when`, `failFast`, `services`, `wait`,
  `environment`, `shards`, `buildCache`, job `concurrency`, and
  `platform.{os,arch,identity,pool,labels}` fail compilation. Unknown keys are
  silently ignored by hosted runs, so double-check key spelling.

## 2. Authoring `*.ci.md` prompt checks

Drop any regular UTF-8 file ending in lowercase `.ci.md` (up to 48 KiB) to
define an agent-evaluated CI check scoped to its parent directory:

- `.ci.md` (repo-wide), `apps/api/.ci.md`, or `apps/api/security.ci.md`
  (named check; job id is the file path).
- Optional YAML frontmatter (unknown fields fail the check):

```markdown
---
name: api security
timeoutMinutes: 30
---

Fail this check if any new endpoint under this folder skips auth middleware.
Explain which file and handler missed it.
```

- Allowed frontmatter keys: `name` (max 100 chars), `model`,
  `timeoutMinutes` (5-60, default 30).
- Runs in a no-network, no-secrets sandbox over the directory's plain files
  with the unified diff wrapped in a fixed preamble. Fails closed unless the
  agent returns a verdict (`success`, `failure`, `skipped`, or `neutral`).
- Requires Origin CI and prompt checks to be enabled on the repository, and a
  **team-owned** repository (user-owned repos fail at setup because prompt
  checks run under the team's `origin-ci` service account). If prompt checks
  are not enabled, `.ci.md` files are skipped. When a `.ci.md` check does
  not appear, inspect live Origin CI as described under "When Origin CI runs"
  and report whether the other Origin CI jobs ran without it.
- `origin.ci.ts` also supports `{ prompt, model }` steps or job-level
  `prompt` with the same constraints (blocked egress, no `secrets` or
  `oidc`, never cached, team-owned repo).

## 3. Validating a workflow

- `@origin/ci` type packages and a standalone local dry-run CLI are not
  published. Push a commit that matches `on` (a check on a pull request needs
  `pull_request` in `on`) and inspect the **Origin CI** rollup check: compile
  errors appear there directly, and newly added or edited jobs run because
  their definition changed.
- To catch missing `inputs` before pushing, copy only the job's declared
  input files into a clean directory at the same relative paths and run the
  steps there.

## 4. Secrets, egress, and OIDC

### Origin CI secrets

- Declare secret handles on the job: `secrets: ["npm-token", "deploy-key"]`.
  Each handle is delivered as an uppercased environment variable with `-`
  replaced by `_` (`npm-token` -> `NPM_TOKEN`).
- Origin CI automatically sets `ORIGIN_SECRET_NAMES` to the comma-separated
  handles the job received (never their values).
- Reserved names differ by mechanism: secret handles reject names whose env
  var starts with `ORIGIN_` or `CURSOR_` or equals
  `HTTP_PROXY`/`HTTPS_PROXY`/`ALL_PROXY`/`NO_PROXY`; `$ORIGIN_CI_ENV`
  writes refuse `ORIGIN_CI_ENV`, `ORIGIN_CI_PATH`, `_oci_*`, `_ocie_*`,
  and `ORIGIN_SECRET_*`.
- Never put secrets in `env`, and never ask the user to paste secret values
  into chat. Secrets are stored as `environment_variable` (injected into the
  env var) or `http_header` (placeholder in the env var; Origin's egress
  proxy injects the real header only on requests to `httpHost`), each with a
  `releaseToPullRequests` setting.
- **Required for every job with `secrets`:** block-mode egress
  (`egress: { allow: [...] }` or `egress: { allow: [] }`) and CI secrets
  enabled for the repository. Open or alert-mode egress is refused at setup.
- To inspect configured secret names (never values), call
  `cursor-origin-list_origin_ci_secrets` (or `list_origin_ci_secrets` on
  direct MCP clients) when available. Setting or rotating secret values is
  done by a human under the repository's **Settings > CI** page on cursor.com.

### Egress rules

- Omitted: any host reachable (routes are reported).
- `{ allow: ["api.example.com"] }`: block mode (default when `allow` is
  set). List exact lowercase hostnames only (such as your package registry or
  API host) — no schemes, ports, paths, or wildcards.
- `{ allow: [...], mode: "alert" }`: allows unlisted hosts and reports them.
- `{ allow: [] }`: closed network (eligible for action cache; use only when
  steps make no outbound network calls).
- `tcp: ["db.example.com:5432"]`: raw non-HTTP TCP in block mode only (IPv4
  only, no wildcards, max 32 resolved addresses, disables action cache).

### OIDC (prefer over static cloud keys)

- When OIDC is enabled for the repository, set
  `oidc: { audience: "sts.amazonaws.com", aws: { roleArn, sessionTags: true } }`
  (or extra `tokens: { name: { audience } }`).
- Token is written to `/run/origin/oidc/token` (15-minute max lifetime,
  refreshed every 5 minutes), issuer `https://api.cursor.com`. Always pin
  trust policies on `sub`:
  `repo:<repoUuid>:ref:refs/heads/<branch>:job:<jobId>` for branch pushes,
  `repo:<repoUuid>:pull_request:job:<jobId>` for pull requests, and
  `repo:<repoUuid>:pull_request_review:job:<jobId>` for review runs.

## 5. Reading, debugging, and rerunning CI checks

- **With the `origin` CLI (local / cloud-agent workspaces):**
  - `origin pr checks <number> --watch` — poll until checks finish.
  - `origin pr checks <number> --name 'apps/web.*'` — filter checks by glob.
  - `origin pr checks <number> --log <check name>` — print the full log of a
    finished pull request job.
- **With Origin MCP tools (when listed; external MCP clients omit the
  `cursor-origin-` prefix):**
  - `cursor-origin-checks_read` — check status rollups for a pull request,
    commit, suite, or run.
  - `cursor-origin-list_origin_ci_jobs`, `cursor-origin-get_origin_ci_run`,
    `cursor-origin-get_origin_ci_job` (supports `logOffset` and
    `liveCursor` for live logs on running jobs), and
    `cursor-origin-rerun_origin_ci_run` (starts a new run for a finished pull
    request run on the current head; push runs cannot be rerun via MCP).
- **Web UI:** PR runs are in the PR's **Checks** tab on cursor.com; push runs,
  step timelines, and run/job cancellation are in the repository's **CI** tab
  (and CI secrets are managed under **Settings > CI**).

### Common failure signatures

| Symptom | Cause and fix |
| --- | --- |
| **Origin CI** rollup fails before jobs start | Config compile error (read the rollup message), >20,000 changed files, >256 selected jobs, >30s evaluation, or an input glob too large to list. |
| `Infrastructure failure` at job start | Refused job config: `secrets` without block egress or CI secrets disabled, `oidc` or `capabilities: ["docker"]` not enabled for the repo, non-hostname in `egress.allow`, or unsafe `outputs` glob. |
| Command not found | Tool is absent from the chosen image; install under `/tmp` and append to `$ORIGIN_CI_PATH`, or choose an image that includes it. |
| File not found in step | File exists in the repo but is missing from `inputs`. |
| `Permission denied` during install | Install under `/tmp`, not `/opt`. |
