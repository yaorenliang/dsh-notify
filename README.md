# dsh-notify

[![npm](https://img.shields.io/npm/v/@yaorenliang%2Fdsh-notify?label=npm)](https://www.npmjs.com/package/@yaorenliang/dsh-notify) [![CI](https://github.com/yaorenliang/dsh-notify/actions/workflows/ci.yml/badge.svg)](https://github.com/yaorenliang/dsh-notify/actions/workflows/ci.yml) [![license](https://img.shields.io/badge/license-MIT-blue)](./LICENSE)

[中文](./README.zh.md) | English

<sub>★ <a href="https://github.com/yaorenliang/dsh-notify">Star the repo</a> if this saved you a plugin — that is how the next person finds it.</sub>

One notification plugin for [DeepSeek Harness](https://github.com/deepseek-ai/dsh): **browser system notifications and Bark push, decided once**.

Most setups end up with two plugins — one that shows browser notifications and one that pushes to a phone. They classify events independently, so they drift: the phone reports "turn 12 ended" while the browser reports "finished", an approval arrives twice, and a subagent's chatter leaks into both. `dsh-notify` classifies once on the Host, then fans the same event out to every channel.

## Screenshots

![dsh-notify screenshot: one decision on the Host, fanned out to a browser channel and a Bark channel](docs/screenshot-notify-en.png)

The whole path in one picture: the Host decides once, five event kinds, a delivery policy, then two channels.

## What you get

- **Browser channel** — system notifications with a per-kind sound, click to jump back to the session, collapse by kind so a burst stays one card.
- **Bark channel** — APNs push to your phone even with the browser closed, with a group, per-kind sounds, and an optional link back into the UI.
- **Tells you what you asked** — the title is the session name with a status mark, the body is the prompt you last typed (falling back to the answer when a scheduled turn has none).
- **One event model** — `completed`, `failed`, `interrupted`, `approval`, `question`. Each logical happening is delivered at most once.
- **Quiet by design** — subagent sessions are silent, the session you are actively looking at stays quiet, and a stale presence report never hides an approval.
- **One settings page**, bilingual, matching the Harness UI, with a test button per channel and masked secrets.
- **Authenticated transport** — configuration and the live stream ride Connection's `/api` fence; there is no unauthenticated route to change your device key.

## Install

```sh
dsh plugin --profile web add @yaorenliang/dsh-notify
```

Then reload the page and open **Settings → Session alerts**, paste your Bark device key, enable the channels you want, and press **Test** on each. The profile hot-applies the bundle, so no restart is required.

From a local checkout:

```sh
pnpm install
pnpm build
dsh plugin --profile web add ./dsh-notify
```

## Configuration

The Host owns one JSON document in the active profile directory (`~/.dsh/profiles/web/dsh-notify.json` by default, or `$DSH_PROFILE_DIR` when set). The browser only ever receives a redacted projection: a secret shows as `configured` plus its last four characters, an empty field keeps the stored value, and only an explicit `null` erases one.

| Key | Meaning |
|---|---|
| `bark.baseUrl` | UI root a push click opens, e.g. `http://127.0.0.1:3080`. Empty pushes without a link. |
| `notifySubagents` | Whether sessions spawned by another session may alert. Off by default. |
| `events.<kind>.enabled` | Per-kind switch for both channels. |
| `events.<kind>.sound` | Browser sound: `chime`, `fault`, `pop`, `alert`. |
| `events.<kind>.barkSound` | Bark sound name; `system` uses the device default. |
| `browser.enabled` / `browser.volume` | Browser channel and its volume (0–1). |
| `browser.currentSessionMode` | `hidden` (quiet only while the tab is visible), `unfocused` (quiet only while focused), `always`. |
| `bark.enabled` / `bark.serverUrl` / `bark.deviceKey` | Bark channel and credentials. |
| `bark.group` | Notification group shown by the Bark app; defaults to `DSH`. |

## How it works

```
Host events ──► classifier ──► delivery policy ──► ┬─► Bark (HTTPS)
 (turn/end,      (5 kinds,      (subagent,         └─► SSE ──► browser card + sound
  approval/asked, one per         presence,
  questions)      happening)      per-kind switch)
```

- The Host listens to `session/event` for `turn/end`, to the `approval/request` waterfall for permissions, and to `user-questions/request` for questions. A turn is `completed` only when its recorded reason says so.
- Presence is reported by the browser (`visible`, `focused`) and expires; an expired report means "nobody is looking" and the notification goes out.
- Transport is one SSE stream plus four JSON routes under `/api/dsh-notify/*`, registered through `ctx.connection.fetch` so Connection authenticates every request.

## Requirements

- DeepSeek Harness `^0.3.0-rc.2 || ^0.4.0-rc.1`, Node `>=20`.
- A Bark app on iOS for the phone channel (the server defaults to `https://api.day.app`).

## Development

```sh
pnpm install
pnpm test        # unit tests for the event model, policy, config, and channels
pnpm typecheck
pnpm build       # Host ESM entry + browser lazy-CJS bundle
node scripts/accept.mjs --test   # after a restart: check the live Host end to end
```

Layout: `src/core` is pure logic (no Host, no DOM, runs under vitest), `src/host` owns classification and delivery, `src/client` owns presentation.

## Documentation

Deeper documents, each in English and Chinese:

| | |
|---|---|
| Architecture | [English](./docs/architecture.md) · [中文](./docs/architecture.zh.md) |
| Design decisions | [English](./docs/decisions.md) · [中文](./docs/decisions.zh.md) |
| Publishing | [English](./docs/publishing.md) · [中文](./docs/publishing.zh.md) |
| Verification | [English](./docs/verification.md) · [中文](./docs/verification.zh.md) |
| Event model detail | [English](./docs/DETAIL.md) · [中文](./docs/DETAIL.zh.md) |
| Changelog | [English](./CHANGELOG.md) · [中文](./CHANGELOG.zh.md) |
| Security policy | [English](./SECURITY.md) · [中文](./SECURITY.zh.md) |

## License

MIT © 姚壬亮
