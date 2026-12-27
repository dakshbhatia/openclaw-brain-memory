# Brain: long-term agent memory for OpenClaw

Brain is memory for AI agents and apps: every line it recalls opens the exact words it came from.

```sh
openclaw plugins install clawhub:@dakshbhatia/brain-memory
```

This plugin gives your personal OpenClaw agent long-term memory. Once you approve, it saves your new
messages and the agent’s final replies from your terminal and dashboard chats, on your Gateway computer.
A later chat recalls them with citations that open the exact message and name who said it.
No Brain account or key is needed. Use OpenClaw 2026.12.3 or later.

## Turn it on

1. **Install.** Run the command above and answer **y** to its questions. Where OpenClaw lists what the plugin may
   do, “Conversation access” lets Brain save your messages. “Prompt injection” is OpenClaw’s term for adding text to
   your model’s prompt, which is how Brain hands over what it recalls.
2. **Approve.** Read what Brain saves, then agree, in the terminal or in the dashboard.
   - **Terminal.** Run `openclaw tui`, type `/brain` and read. Type `/brain approve` to agree.
   - **Dashboard.** Run `openclaw dashboard`, choose **Add Brain** above the chat, read and choose **Approve**.
     This covers the terminal chat and the dashboard chats in that browser.
3. **Check it.** Say “I’ll bring a red kite to the picnic.” Start a new chat, with `/new` in the terminal or
   **New session** in the dashboard, and ask “What did I say I’d do?” Brain quotes your promise and names you as
   the speaker.

If you approved in the terminal, choose **Use Brain in this browser** in the dashboard to include its chats.
Every browser approved here reads and adds to the same memory, so approve only in your own.

To open a saved message, go to **Brain memory** in the dashboard and choose **View saved source**.
In OpenClaw 2026.12.21 the page is under **Pages**, the three dots.

## What it keeps, and who reads it

- Brain saves your direct messages and the agent’s final replies from the moment you approve. It leaves out group
  chats, forwarded messages, attachments and unattended runs. Recognized secrets are redacted.
- Brain skips a message over 96 KiB and writes one warning to the log without the message. If it skips your
  message, it also skips the reply.
- Your OpenClaw model, and any fallback model you configure, may receive relevant quoted passages. OpenClaw can
  reuse the assembled prompt if it switches providers during a turn.
- A changed fact keeps both versions. Two or more recalled lines end with their order, oldest to newest.
- A guess can still appear last, and a change inside a question can still be missed, especially if you reuse an earlier value.
- To forget the message cited as ⟨2⟩ in your latest terminal answer, type `/brain forget 2`. Read the saved
  words and the number of other exact copies, then type `/brain forget 2 confirm` in the same chat within five
  minutes. Only the cited record is erased. Other copies, replies and other parts of a split message can still
  come back. Brain never retries an erase whose outcome is unknown.
- Workspaces connected through Add Brain cannot erase single messages yet because that requires a developer key with erase permission and access to Originals.
- To count hosted copies, the plugin reads your current messages in the project through `/v1/export` at both steps.
  The plugin keeps the export out of storage and model requests. Each page has 3.5 seconds and the whole count
  has 30 seconds. If time runs out, you can still review and erase the cited message without a count.
- Hosted citation numbers expire after a Gateway restart or when you erase one line of an answer.
  Ask the question again first. Then use a number from the new answer.
- A saved promise records what was said. It does not confirm the task was completed.
- To stop, type `/brain off`, or choose **Disable memory** in the dashboard. To delete what Brain saved, type
  `/brain erase`, or choose **Erase local memory**. OpenClaw manages its own chat history independently.

## What else you can ask

- “What did you say you’d do?” quotes the agent’s latest promise from an earlier chat. Whether you ask about
  your promise or the agent’s, your model answers if that speaker made a promise in this chat or Brain finds
  none in earlier chats.
- “What did you say about the lantern ferry pickup?” finds an earlier answer by the topic of your own question. When
  one saved question matches and has a verified reply, Brain quotes the reply or a cited excerpt.
- Paste a complete saved message in quotation marks and ask who wrote it. Add “Speaker only” for just the
  recorded sender. A sender can quote someone else.

OpenClaw can deliver these quotes without calling a model. Questions in Chinese, Japanese and Thai find saved
messages by matching words, even without spaces.

## Recall an Alfred conversation

Open **Brain memory → Import an Alfred chat**. Select a JSON file containing your conversation with Alfred. Review its name, message count, speakers and model access, then click **Import chat**. Use an array with a `role` and a text `content` for each message.

```json
[
  {"role": "user", "content": "Which lantern should we bring?"},
  {"role": "assistant", "content": "Bring the saffron lantern."}
]
```

A citation opens the exact imported words and identifies you or Alfred as the speaker. Future personal chats can send relevant excerpts to your configured OpenClaw model and its fallback models. Disabling memory stops recall. If you enable it again, select the file again to restore its recall permission. Messages erased with `/brain forget` stay erased when you select the same file. Erasing memory removes the retained import. The dashboard accepts up to 2,000 messages or 2 MiB per file.

## Connect your workspace

For hosted memory, your workspace operator provisions a private invitation for the installation, person and project. The host receives its scoped credential after you approve that connection. An existing hosted setup continues using its approved workspace. Hosted memory works in the terminal chat.

The default pairing issuer is `https://brain.new`. For a separate workspace issuer, an administrator can set `BRAIN_PAIRING_ISSUER` in the Gateway environment before starting it. The issuer must use HTTPS, with loopback HTTP on `127.0.0.1` supported for local previews. Owner-only files hold the device binding and scoped credential.

[Brain setup and privacy guide](https://brain.new/integrations/openclaw/) · [OpenClaw plugin installation](https://docs.openclaw.ai/cli/plugins/install)

## Update, or pin a version

Stop the Gateway, run the update, then start the Gateway again.

```sh
openclaw plugins update brain-memory
```

To pin the release from GitHub instead, run this command. OpenClaw asks you to trust the source yourself.
Add `--force` to use this copy instead of the one you have. Switching from ClawHub can leave both copies on disk.

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.8.16
```

Both hold the same plugin and dashboard code. The ClawHub package adds its scoped name, this guide and the icon,
so its checksum differs from the [GitHub download](https://github.com/dakshbhatia/openclaw-brain-memory/releases/tag/v0.8.16).
To check the loaded version and hooks, run `openclaw plugins inspect brain-memory --runtime --json`.
If it says `disabled`, run `openclaw plugins enable brain-memory`: OpenClaw 2026.12.3 keeps a plugin off when you
remove it and install it again.

**Adding memory to an app?** Install `brain-new` from PyPI or npm in the app.
Python imports `brain`. The PyPI package named `brain` is unrelated.
Follow the [app guide](https://brain.new/docs/agent.md) to save a message,
restart, open the citation and check that another user sees nothing.
Leave the developer’s personal profile unchanged.

## Usage counts

**Share OpenClaw usage counts** is checked in **Add Brain** for new personal
setups. Uncheck it for a private setup, outside the US or on a shared machine.
Both choices give you the same features. Approving in the terminal never turns sharing on.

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
