---
title: Remote commands
description: Start and stop a profile on another computer of your account, such as a headless runner or the office desktop, from a script or the command line.
---

A script connected with [cloud access](/docs/automation/cloud/) can start and stop cloud profiles on another device of your account: the Mirage app on a desktop or a [headless runner](/docs/automation/headless/). The script needs no network path to that device: the command goes through the Mirage server.

The server cannot make up a command. The script signs each one with its own device key, and the device that runs it checks the signature against the devices your account approved. A command older than five minutes, or one that already ran, is refused.

## Turn commands on

Commands are off on every device until you turn them on there. A device with commands off does not take them, and they expire on the server after five minutes.

- In the app: **Settings › Account**, then **Run commands from scripts and other devices**. The block also shows this device's id.
- On a headless runner: set `MIRAGE_REMOTE_COMMANDS=1` in its environment. `0` turns them off whatever was saved.

The device must be signed in to the account and hold its keys. A profile runs only where it is: a cloud profile reaches the device by sync.

## Send a command

:::note
The SDKs and the command line are not published on npm and PyPI yet: see [SDK](/docs/automation/sdk/).
:::

```sh
mirage cloud remote targets
mirage cloud remote start "Shop 12" --device <id>
mirage cloud remote stop "Shop 12" --device <id>
```

`targets` lists the desktops and runners of the account, the most recently seen first. The profile is an id or the exact name of a cloud profile in the script's workspace, outside the trash. The command waits up to 60 seconds for the outcome (`--timeout <seconds>`, up to 300) and exits with 1 unless the device answered `done`. `--no-wait` returns once the server has queued it.

From TypeScript:

```ts
import { readFile } from "node:fs/promises";
import { MirageCloud } from "@mirage-browser/sdk/cloud";

const cloud = await MirageCloud.connect(JSON.parse(await readFile("cloud.json", "utf8")));
const [runner] = await cloud.commands.targets();
const done = await cloud.commands.send({ device: runner.id, kind: "profile.start", profileId: "…" });
console.log(done.status, done.detail);
```

`send` throws `timeout` when nobody took the command in time (the device is offline or has commands off) or the device did not finish it in time: a slow browser start needs a longer `timeoutMs`. A timeout does not cancel the command: the device can still run it until it expires, five minutes after sending. Check `cloud.commands.get(id)` before you send it again. To stop waiting earlier, pass `signal` from an `AbortController`: `send` then rejects with `AbortError`, and the command goes on in the same way.

From Python:

```python
from mirage_sdk.cloud import MirageCloud, load_credentials

cloud = MirageCloud.connect(load_credentials("cloud.json"))
runner = cloud.commands.targets()[0]
done = cloud.commands.send(runner["id"], "profile.start", "…", timeout=120)
print(done.status, done.detail)
```

`send(..., wait=False)` returns once the server has queued the command; `cloud.commands.get(id)` reads its outcome later.

## Outcomes

| Status | Meaning |
|---|---|
| `done` | The profile started or stopped |
| `failed` | The device tried and could not; `detail` says why |
| `refused` | The device did not run it; `detail` is the reason |
| `expired` | No device took it in five minutes |

Reasons for `refused`: `disabled` (commands were turned off meanwhile), `signature` (the sender is not a device of this account, or the signature is wrong), `stale` (the clocks differ by more than five minutes), `replay` (this command already ran), `wrong_target`, `unknown_profile` (the profile is not on that device), `workspace` (a script's command for a profile that is only on that computer).

## Limits

- Start and stop only. Running a scenario or opening a page goes through the device's [Local API](/docs/automation/).
- Only your own devices. A teammate's computer does not take your commands.
- 60 commands a minute per account.
