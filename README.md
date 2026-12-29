# Brain memory for OpenClaw

Brain gives AI agents memory across chats.
Watch a new chat find the right address and cite the message that changed it.

```sh
uv run https://brain.new/docs/langchain-memory.py
```

This standalone [Python demo](https://brain.new/docs/langchain-memory.py) runs locally with a scripted model and no API key. It does not install the OpenClaw plugin. [Install the plugin](#install-brain). Use `uv` with Python 3.12+ on macOS, Linux or WSL 2.

The demo edits the order. In OpenClaw, try sending the change as a separate message.

> Deliver the walnut desk to Harbour Lane. Ring twice.
>
> Mill Road instead.

The driver needs two words from each message. **Mill Road. Ring twice.**

Ask “Where should the walnut desk go instead?” in a new chat. Brain can find both messages. Open the citations to check them. If only the order comes back, ask “What did I say instead?”

## Install Brain

Install [Brain from ClawHub](https://clawhub.ai/dakshbhatia/plugins/brain-memory) with OpenClaw 2026.12.3 or later. Local memory needs no Brain account or API key.

```sh
openclaw plugins install clawhub:@dakshbhatia/brain-memory
```

OpenClaw asks for **Conversation access** to read messages and **Prompt injection** to put
saved quotes in the model’s prompt. Review the permissions and answer **y** if you agree.

## Turn on memory

With your approval, Brain saves direct chats on your Gateway computer and can
send quotes to your OpenClaw model and any fallback model you configure.

- **In the terminal**, run `openclaw tui`, type `/brain` and read the terms. Type `/brain approve`
  to agree. Terminal approval leaves [usage sharing](#usage-counts) off for new setups.
- **In the dashboard**, run `openclaw dashboard` and choose **Add Brain** above the chat.
  **Share OpenClaw usage counts** is checked for new personal setups. Uncheck it if you’re
  outside the US, use a shared computer or prefer to keep reports off. Review the terms and
  choose **Approve** to include both this browser’s chats and the terminal.

If you started in the terminal, choose **Use Brain in this browser** to add the dashboard.
Every approved browser reads and adds to the same memory. Use only your own.

## Try it in two chats

Send the two messages above in a direct chat, one at a time. Wait for OpenClaw
to finish each reply.

Start a new chat with `/new` in the terminal or **New session** in the dashboard.
Ask where to send the driver.

> Where should the walnut desk go instead? What should the driver do at the door?

Brain matches words. “Walnut desk” helps it find the order. “Instead” helps it
find the change. If you see only the first message, ask “What did I say instead?”

In the dashboard, go to **Brain memory** and choose **View saved source** for
each citation. The second message changes the address. The first still tells
the driver to ring twice.

In OpenClaw 2026.12.21, open the three dots to find **Pages**.

## Find an earlier answer

Ask “What did **I** say I’d do?” for your last promise or “What did **you** say
you’d do?” for the agent’s. A promise records what someone said. It doesn’t tell
you whether they did it.

If you remember the topic, ask “What did you say about the walnut desk?”
When one saved question matches and Brain can verify the reply, it quotes that
reply or a cited excerpt.

If you remember the words, paste the complete message in quotation marks and ask who wrote it.
Add “Speaker only” for just the recorded sender. A sender can quote someone else.

OpenClaw can return these quotes without calling a model. For a question about a promise,
your model answers if that speaker made one in this chat or Brain finds none in earlier chats.

## What Brain saves and what it can miss

After approval, Brain saves your new direct messages and the agent’s visible final
replies. It skips group chats, forwarded messages, attachments and unattended runs.
It redacts secrets it recognizes. A message over 96 KiB triggers one warning in
the log without the text. Brain skips that message and, if it was yours, the reply too.

When OpenClaw switches providers during a turn, it can reuse the same prompt,
including any quotes from earlier chats.

Search matches words, including in Chinese, Japanese and Thai without spaces. When you
change a detail, Brain keeps both messages. If it recalls several lines, it shows their
order from oldest to newest at the end. A guess can still appear last. Brain can miss a
change inside a question, especially if you reuse an earlier value.

## Stop or erase local memory

- **Pause** with `/brain off` or **Disable memory** in the dashboard. Saved messages stay on the Gateway.
- **Erase one message** with its citation number from the latest terminal answer. For ⟨2⟩,
  type `/brain forget 2`. Review the words and the count of other exact copies. To erase that
  record, type `/brain forget 2 confirm` in the same chat within five minutes.
  If the Gateway restarts, preview it again. Other copies, replies and other parts of a
  split message can still come back.
- **Erase all local memory** with `/brain erase` and confirm when prompted, or choose
  **Erase local memory** in the dashboard. OpenClaw keeps its own chat history.

## Import an Alfred chat

In **Brain memory**, choose **Import an Alfred chat** and select a conversation file.
Review the name, message count, speakers and model access before choosing **Import chat**.
The dashboard accepts up to 2,000 messages or 2 MiB per file. Use a JSON array like this one.

```json
[
  {"role": "user", "content": "Deliver the walnut desk to Harbour Lane. Ring twice."},
  {"role": "user", "content": "Mill Road instead."}
]
```

Each citation opens the imported words and identifies you or Alfred as the speaker.
Your OpenClaw model and its fallbacks may receive excerpts in future personal chats.

Disabling memory stops recall. If you turn it back on, select the same file again to
allow recall. Messages deleted with `/brain forget` stay erased. Erasing all local memory
removes the import.

## Connect your workspace

Hosted memory works in the terminal. Your workspace operator sends a private invitation
for your installation, identity and project. When you approve, the host receives a credential
for that connection. An existing setup keeps using the workspace you approved.

Workspaces connected through **Add Brain** can’t erase individual messages yet.
That requires a developer key with erase permission and access to Originals.

With that key, you can erase only your own messages. At preview and confirmation, Brain
reads your current messages in the project through `/v1/export` to count exact copies.
The plugin neither stores the export nor sends it to a model. Changes during the count
can be missed. If a page takes over 3.5 seconds or the whole count takes over 30 seconds,
you can review and erase the cited message without a count.

Hosted citation numbers expire when the Gateway restarts or you erase one line of an answer.
Ask again and use a number from the new answer. Brain never retries an erase if the outcome
is unknown.

The default pairing issuer is `https://brain.new`. Administrators can set `BRAIN_PAIRING_ISSUER`
in the Gateway environment before startup. Use HTTPS or, for a local preview, HTTP on `127.0.0.1`.
Only the owner can read the files that hold the device binding and credential.

[Brain setup and privacy guide](https://brain.new/integrations/openclaw/) · [OpenClaw plugin installation](https://docs.openclaw.ai/cli/plugins/install)

## Update or pin a version

Stop the Gateway, run the update, then start the Gateway again.

```sh
openclaw plugins update brain-memory
```

To pin a GitHub release, review the source when OpenClaw asks. Add `--force` to replace
an existing install. Switching from ClawHub can leave both copies on disk.

```sh
openclaw plugins install git:github.com/dakshbhatia/openclaw-brain-memory@v0.8.16
```

Both packages contain the same plugin and dashboard code. ClawHub adds its scoped name,
this guide and the icon, so its checksum differs from the
[GitHub download](https://github.com/dakshbhatia/openclaw-brain-memory/releases/tag/v0.8.16).
Check the loaded version and hooks with `openclaw plugins inspect brain-memory --runtime --json`.
If it says `disabled`, run `openclaw plugins enable brain-memory`. OpenClaw 2026.12.3 keeps a
plugin off when you remove and reinstall it.

## Usage counts

You get the same features whether or not you share counts. In **Add Brain**,
**Share OpenClaw usage counts** starts checked for new personal setups. Approving in the
terminal never turns sharing on. Installation alone sends no report. Automation should
leave this choice to the owner. Earlier private choices stay private.

With sharing on, empty HTTPS requests to brain.new count setup, first use, saves, successful
recalls, later-day matches, daily and weekly activity, and returns on UTC days 1, 7 and 30.
New setups include the client, setup source and OS family. A first recall requires an earlier
save in that profile. Return recalls count once on a later UTC date and on days 1, 3, 7, 14
and 30 after that first recall.

The host sees your IP address. Reports contain no messages, keys, paths, device IDs or profile
identifiers. Private markers in `~/.brain-usage` limit repeats. Deleting them resets counts
and choices. Brain does not retry a failed report.

Choose **Stop sharing usage counts** in the dashboard to stop reporting for this plugin
in your OS account. You can keep using memory. To disable reports before launch,
set `BRAIN_TELEMETRY_DISABLED=1` or `DO_NOT_TRACK=1`. CI and `BRAIN_INTERNAL` also suppress
reports. To stop all updated clients, including earlier environment choices, run
`mkdir -p ~/.brain-usage && touch ~/.brain-usage/disabled`.

**Building an app?** [Install `brain-new` in your app](https://brain.new/docs/agent.md) from
PyPI or npm. In Python, import `brain`. The PyPI package named `brain` is unrelated.
Check that a fresh process can open a citation and another user sees nothing.
Leave the developer’s personal profile unchanged.
