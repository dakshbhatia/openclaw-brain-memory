# Brain Memory for OpenClaw

Brain gives a personal OpenClaw TUI cited recall across chats. After you approve your workspace connection, the Gateway saves your direct messages and retrieves earlier statements for the next conversation. The plugin uses Brain’s HTTP API inside the Gateway and requires OpenClaw 2026.12.3 or later.

## Install

Run this in the personal OpenClaw profile that will use Brain. OpenClaw asks you to review the source and its conversation-read capability.

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.3.0
```

For a digest-pinned installation, download the [0.3.0 archive](https://github.com/dakshbhatia/openclaw-brain-memory/releases/download/v0.3.0/brain-memory-0.3.0.tgz) and run:

```sh
printf '%s  %s\n' bae92da3e3cbc7555c0167a51fa555d12a286b7199ef7aa8171475c5d4117efb brain-memory-0.3.0.tgz |
  shasum -a 256 -c - &&
  openclaw plugins install npm-pack:./brain-memory-0.3.0.tgz
```

The Gateway activates the installed plugin when it starts. To check the loaded version and hooks, run `openclaw plugins inspect brain-memory --runtime --json`.

## Connect your workspace

Your workspace operator provisions a private invitation for this personal OpenClaw profile. In the OpenClaw dashboard, click **Add Brain**, review the exact workspace and scope, then click **Approve**. You can also open the invitation supplied by your operator. The **Brain memory** page and the personal TUI command `/brain` show connection status.

Tell your agent a preference, start a fresh personal TUI chat with `/new`, and ask about it. The plugin binds the grant to the local primary device. Group chats, forwarded messages and unattended runs remain outside this integration. Your configured model receives relevant cited context for an eligible turn.

The default pairing issuer is `https://brain.new`. For a separate workspace issuer, an administrator can set `BRAIN_PAIRING_ISSUER` in the Gateway environment before starting it. The issuer must use HTTPS, with loopback HTTP on `127.0.0.1` supported for local previews. Owner-only files hold the device binding and scoped credential.

[Brain](https://brain.new) · [OpenClaw plugin installation](https://docs.openclaw.ai/cli/plugins/install)
