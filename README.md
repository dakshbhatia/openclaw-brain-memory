# Brain Memory for OpenClaw

Brain is memory for AI agents and apps: every line it recalls opens the exact words it came from.

```sh
openclaw plugins install clawhub:@dakshbhatia/brain-memory
```

Give your personal OpenClaw terminal chats memory across sessions. After you
approve, the plugin saves eligible direct messages and final replies on your
Gateway computer. A citation opens the original words and the recorded speaker.
Use OpenClaw 2026.12.3 or later.

**Adding memory to an app?** Install `brain-new` from PyPI or npm in the app.
Python imports `brain`. The PyPI package named `brain` is unrelated.
Follow the [app guide](https://brain.new/docs/agent.md) to save a message,
restart, open the citation and check that another user sees nothing.
Leave the developer’s personal profile unchanged.

**Check it after setup.** In a personal TUI chat, say “I’ll bring a red kite
to the picnic.” Enter `/new` and ask “What did I say I’d do?” Check that the
Original shows your promise with you as the speaker.

## Install from Git

The ClawHub command above is the shortest route. To pin the Git release instead, run this in the personal OpenClaw profile that will use Brain. OpenClaw asks you to review the source and its conversation-read capability.

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.8.14
```

**Share OpenClaw usage counts** is checked in **Add Brain** for new personal
setups. Uncheck it for a private setup, outside the US or on a shared machine.
Both choices give you the same features.
[What gets counted](#usage-counts)

The [release](https://github.com/dakshbhatia/openclaw-brain-memory/releases/tag/v0.8.14) also includes a downloadable plugin archive and checksum.

## Update Brain Memory

[Version 0.8.14](https://github.com/dakshbhatia/openclaw-brain-memory/releases/tag/v0.8.14) can find saved messages in Chinese, Japanese and Thai by matching words, even without spaces.

Stop the Gateway before updating. Run the command for the source you installed from.

**ClawHub**

```sh
openclaw plugins update brain-memory
```

**Git pinned to 0.8.14**

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.8.14 --force
```

Start the Gateway again. To check the loaded version and hooks, run `openclaw plugins inspect brain-memory --runtime --json`.

## Use local memory

In the owner dashboard, click **Add Brain**, review the local storage and model access, and click **Approve**. Your OpenClaw model and any fallback model you configure may receive relevant quoted passages. OpenClaw can reuse the assembled prompt if it switches providers during a turn.

1. In the paired personal TUI, say “I’ll bring a red kite to the picnic.”
2. Enter `/new` and ask “What did I say I’d do?”
3. Check the speaker and exact promise in the cited Original. To check an assistant
   commitment instead, ask “What did you say you’d do?” after the assistant makes one.

OpenClaw can deliver these quotes without calling a model. To revisit an earlier answer, ask “What did you say about the lantern ferry pickup?” using the topic from your own earlier question. When one saved question matches and has a verified reply, Brain quotes the reply or a cited excerpt. Open the Original to see the complete text.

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

New setups include the broad setup source, OS family and client. The first successful recall must follow an earlier save in that profile. Later recalls are counted once on another UTC date and on days 1, 3, 7, 14 and 30 after that first recall. No profile identifier leaves the machine.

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
