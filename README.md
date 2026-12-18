# Brain Memory for OpenClaw

**Adding memory to an app?** Use the [Brain app SDK](https://brain.new/docs/agent.md).
Install `brain-new` from PyPI or npm. In Python, import `brain`. The PyPI package
named `brain` is unrelated. Save in the app, restart it and open a citation to
check the original message. Keep the developer’s personal chat profile separate.

Brain gives a personal OpenClaw TUI cited recall across chats. On a new profile, the TypeScript plugin keeps memory on the computer running your Gateway. After you approve, it saves eligible direct user messages and visible final assistant replies with their speaker. Later chats can quote the saved Original. Requires OpenClaw 2026.12.3 or later.

## Install

Run this in the personal OpenClaw profile that will use Brain. OpenClaw asks you to review the source and its conversation-read capability.

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.8.11
```

**Share OpenClaw usage counts** is checked in **Add Brain** for new personal
setups. Uncheck it for a private setup, outside the US or on a shared machine.
Both choices give you the same features.
[What gets counted](#usage-counts)

The [release](https://github.com/dakshbhatia/openclaw-brain-memory/releases/tag/v0.8.11) also includes a downloadable plugin archive and checksum.

The Gateway activates the installed plugin when it starts. To check the loaded version and hooks, run `openclaw plugins inspect brain-memory --runtime --json`.

## Use local memory

In the owner dashboard, click **Add Brain**, review the local storage and model access, and click **Approve**. Your OpenClaw model and any fallback model you configure may receive relevant quoted passages. OpenClaw can reuse the assembled prompt if it switches providers during a turn. In the paired personal TUI, say something you want to use later. After the assistant makes a commitment, enter `/new` and ask **what did you say you’d do?** For this direct request Brain displays the most recent matching Original with its speaker and source in the TUI. OpenClaw can deliver the saved quote without calling a model. A separate question about what you promised looks up your own words. To revisit an earlier answer, ask “What did you say about the lantern ferry pickup?” using the topic from your own earlier question. When one saved question matches and has a verified reply, Brain quotes the reply or a cited excerpt. Open the Original to see the complete text.

You can paste a complete saved message in quotation marks and ask about it. Brain supplies matching Originals and their recorded senders to OpenClaw’s normal answer model. A sender can quote someone else.

Ask who wrote a complete saved message to see its recorded sender. Add “Speaker only” for just the label. Brain uses the current profile’s authorized sources and checks for conflicting senders.

Profiles with an earlier user-only approval can review the expanded permission in the dashboard. Assistant capture begins after approval. A quoted commitment records what was said.

Open **Brain memory** in the dashboard to view cited source text and its UTF-8 byte range. **Disable memory** stops capture and recall. **Erase local memory** deletes the plugin’s retained sources and switches memory off. OpenClaw manages its own chat history independently. Group chats, forwarded messages and unattended runs are excluded.

## Recall an Alfred conversation

Open **Brain memory → Import an Alfred chat**. Select a JSON file containing your conversation with Alfred. Review its name, message count, speakers and model access, then click **Import chat**. Use an array with a `role` and a text `content` for each message.

```json
[
  {"role": "user", "content": "Which lantern should we bring?"},
  {"role": "assistant", "content": "Bring the saffron lantern."}
]
```

A citation opens the exact imported words and identifies you or Alfred as the speaker. Future personal chats can send relevant excerpts to your configured OpenClaw model and its fallback models. Disabling memory stops recall. If you enable it again, select the file again to restore its recall permission. Erasing memory removes the retained import. The dashboard accepts up to 2,000 messages or 2 MiB per file.

## Connect your workspace

For hosted memory, your workspace operator provisions a private invitation for the installation, person and project. The host receives its scoped credential after you approve that connection. An existing hosted setup continues using its approved workspace.

The default pairing issuer is `https://brain.new`. For a separate workspace issuer, an administrator can set `BRAIN_PAIRING_ISSUER` in the Gateway environment before starting it. The issuer must use HTTPS, with loopback HTTP on `127.0.0.1` supported for local previews. Owner-only files hold the device binding and scoped credential.

[Brain setup and privacy guide](https://brain.new/integrations/openclaw/) · [OpenClaw plugin installation](https://docs.openclaw.ai/cli/plugins/install)

## Usage counts

Choose **Stop sharing usage counts** in the dashboard to stop reporting
for this plugin in your OS account. The setting is independent of saving
messages. Installation alone sends no usage report. Automation should
leave this choice to the owner. Earlier private choices stay private.

With sharing on, empty HTTPS requests to brain.new count setup, client,
broad setup source, first use, saves, successful recalls, later-day hits,
daily and weekly activity, and returns on UTC days 1, 7 and 30. Hosting
sees your IP. No messages, keys, paths or device IDs are sent. Private
markers in `~/.brain-usage` limit repeats. Deleting them resets counts
and choices. There is no retry if delivery fails.

To disable reports before launch, set `BRAIN_TELEMETRY_DISABLED=1` or
`DO_NOT_TRACK=1`. CI and `BRAIN_INTERNAL` also suppress reports. To stop
all updated clients, including earlier environment choices, run
`mkdir -p ~/.brain-usage && touch ~/.brain-usage/disabled`.
