// src/approval.ts
var approval = (chats) => "Save your new direct messages and the assistant’s visible final replies from " + chats + ". They stay on the Gateway computer. Each source identifies who said it. A promise records what was said; it does not confirm completion. Your OpenClaw model and any fallback model you configure may receive relevant quoted passages in future personal chats. Recognized secrets are redacted.";

// src/control-ui.ts
function button(label, run) {
  const el = document.createElement("button");
  el.type = "button";
  el.textContent = label;
  el.addEventListener("click", run);
  return el;
}
function description(text) {
  const p = document.createElement("p");
  p.textContent = text;
  return p;
}
function publicTarget(status) {
  const url = new URL(status.url ?? "");
  if (url.protocol !== "https:" && !(url.protocol === "http:" && url.hostname === "127.0.0.1") || url.username || url.password || url.pathname !== "/pair/native") throw new Error();
  return url;
}
var control_ui_default = {
  id: "brain-memory",
  activate(host) {
    const style = document.createElement("style");
    style.textContent = `
      dialog.brain-memory-dialog {
        box-sizing: border-box; width: min(36rem, calc(100vw - 2rem)); max-height: calc(100dvh - 2rem);
        padding: clamp(1.1rem, 4vw, 1.75rem); overflow: auto; overflow-wrap: anywhere;
        color-scheme: inherit; font: inherit; color: var(--text, CanvasText); background: var(--bg, Canvas);
        border: 1px solid var(--border, GrayText); border-radius: .85rem; box-shadow: 0 1rem 3rem #0004;
      }
      dialog.brain-memory-dialog::backdrop { background: #0007; }
      .brain-memory-dialog h2 { font-size: 1.35rem; line-height: 1.3; margin: 0 0 .65rem; }
      .brain-memory-dialog p { margin: 0 0 1.1rem; line-height: 1.55; }
      .brain-memory-dialog button {
        color: inherit; background: var(--bg-elevated, ButtonFace); font: inherit; font-weight: 550;
        border: 1px solid var(--border, GrayText); border-radius: .45rem; padding: .45rem .8rem; cursor: pointer;
      }
      .brain-memory-dialog button:focus-visible { outline: 2px solid var(--accent, Highlight); outline-offset: 2px; }
      .brain-memory-dialog button:disabled { opacity: .6; cursor: default; }
      .brain-memory-dialog .brain-memory-actions { display: flex; flex-wrap: wrap; gap: .65rem; }
    `;
    document.head.append(style);
    const changes = new EventTarget();
    function view(header2) {
      return (container, { signal }) => {
        const panel = document.createElement(header2 ? "span" : "section");
        container.append(panel);
        let dialog;
        const active = () => !signal.aborted && host.connection.canAdmin;
        function close() {
          if (dialog?.open) dialog.close();
          dialog?.remove();
          dialog = void 0;
        }
        function modal(title, body) {
          close();
          dialog = document.createElement("dialog");
          const heading = document.createElement("h2");
          heading.textContent = title;
          dialog.setAttribute("aria-label", title);
          dialog.className = "brain-memory-dialog";
          dialog.append(heading, description(body));
          document.body.append(dialog);
          dialog.showModal();
          return dialog;
        }
        async function workspace(status) {
          if (!active()) return;
          const tab = window.open("about:blank", "_blank");
          if (tab) tab.opener = null;
          try {
            const expected = publicTarget(status), result = await host.request("brain-memory.open");
            if (!active() || !result.url) throw new Error();
            const target = new URL(result.url);
            if (target.href !== expected.href && !(target.origin === expected.origin && !target.username && !target.password && target.pathname === "/pair/invite/approve" && !target.search && /^#[A-Za-z0-9_-]{43}$/.test(target.hash))) throw new Error();
            close();
            if (tab) tab.location.replace(target.href);
            else window.location.assign(target.href);
          } catch {
            tab?.close();
            panel.append(description("This workspace invitation is unavailable."));
          }
        }
        async function review(action, status) {
          if (!active()) return;
          const copy = {
            "approve-replies": [status.local ? status.replies ? "Use Brain in this browser?" : "Include assistant replies?" : "Add local Brain memory", approval("this profile’s terminal chats and from dashboard chats in this browser") + " Approve only in your own browser: every browser approved here reads and adds to the same memory. You can disable recall and saving, or erase the saved copies in Brain memory.", "Approve"],
            disable: ["Disable local memory?", "This stops saving and recall. Your saved sources stay on this device until you erase them.", "Disable"],
            erase: ["Erase local memory?", "This deletes the saved Brain sources and search index on this device and turns local memory off. OpenClaw keeps its own chat history.", "Erase"]
          }[action];
          const box = modal(copy[0], copy[1]);
          try {
            const { nonce, offerUsage } = await host.request("brain-memory.review", { action });
            if (box !== dialog || !active()) return;
            if (!nonce) throw new Error();
            const choice = document.createElement("input");
            const privateBrowser = navigator.doNotTrack === "1" || navigator.globalPrivacyControl === true;
            if (offerUsage && !privateBrowser) {
              choice.type = "checkbox";
              choice.checked = true;
              const label = document.createElement("label");
              label.append(choice, " Share OpenClaw usage counts with brain.new for this OS account");
              box.append(label, description("New US personal setup only. Otherwise uncheck. Counts include setup source, OS family, saves, recalls and returns on days 1, 3, 7, 14 and 30. No text or device ID. Hosting sees your IP. Stop anytime in Brain memory."));
            }
            const accept = button(copy[2], async () => {
              accept.disabled = true;
              try {
                const result = await host.request("brain-memory.change", { action, nonce, ...offerUsage ? { shareUsage: !privateBrowser && choice.checked } : {} });
                if (!result.changed) throw new Error();
                close();
                changes.dispatchEvent(new Event("change"));
              } catch {
                box.append(description("The change could not be confirmed. Reopen Brain memory to check its status."));
              }
            });
            const actions = document.createElement("div");
            actions.className = "brain-memory-actions";
            actions.append(accept, button("Cancel", close));
            if (action === "approve-replies" && !status.local) actions.append(button("Connect workspace", () => void workspace(status)));
            box.append(actions);
          } catch {
            box.append(description("Reopen the dashboard from this profile to review local memory."), button("Close", close));
          }
        }
        function chooseChat() {
          const box = modal("Import an Alfred chat", "Choose a JSON array of text messages with role and content fields. User messages must be yours and assistant replies must be Alfred’s.");
          const input = document.createElement("input");
          input.type = "file";
          input.accept = ".json,application/json";
          input.setAttribute("aria-label", "Alfred chat JSON");
          const notice = description("");
          box.append(input, notice, button("Cancel", close));
          input.addEventListener("change", async () => {
            const file = input.files?.[0];
            if (!file) return;
            try {
              if (file.size > 2 * 1024 * 1024) throw new Error();
              const raw = await file.text(), messages = JSON.parse(raw);
              if (!Array.isArray(messages) || !messages.length || messages.length > 2e3 || !messages.every((m) => m && Object.keys(m).length === 2 && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")) throw new Error();
              const bytes = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw)));
              const fileSha = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
              if (!active() || box !== dialog) return;
              const reviewBox = modal("Import this conversation?", `${file.name} contains ${messages.length} messages. Brain will save this file’s text in this Gateway profile. Your configured OpenClaw model and any fallback model may receive relevant passages in future personal chats. The Original will identify the speaker as you or Alfred in an imported chat.`);
              const { nonce, offerUsage } = await host.request("brain-memory.review", { action: "import-alfred", fileSha });
              if (!nonce || !active() || reviewBox !== dialog) return;
              const accept = button("Import chat", async () => {
                accept.disabled = true;
                try {
                  const result = await host.request("brain-memory.change", { action: "import-alfred", nonce, file: raw });
                  if (!result.changed) throw new Error();
                  const done = modal("Chat imported", `${result.added} new messages saved from ${result.count} reviewed. Already saved messages can be recalled again under this approval.`);
                  done.append(button("Done", close));
                  changes.dispatchEvent(new Event("change"));
                } catch {
                  reviewBox.append(description("Import could not be confirmed. Reopen Brain memory to review the file again."));
                }
              });
              reviewBox.append(accept, button("Cancel", close));
            } catch {
              notice.textContent = "Choose a valid JSON chat of up to 2 MiB and 2000 messages.";
            }
          });
        }
        async function sources() {
          const box = modal("Saved sources", "Open a recent citation to see its retained original and UTF-8 byte range.");
          const result = document.createElement("pre");
          result.style.whiteSpace = "pre-wrap";
          const list = document.createElement("div");
          box.append(list);
          const page2 = async (before) => {
            const { items } = await host.request("brain-memory.citations", before ? { before } : {}).catch(() => ({ items: [] }));
            if (box !== dialog || !active()) return;
            for (const item of items ?? []) list.append(button(`⟨${item.number}⟩ · ${item.question} · bytes [${item.start},${item.end})`, async () => {
              try {
                const source = await host.request("brain-memory.source", { id: item.source });
                result.textContent = source.text && source.sha256 ? `${source.role === "alfred" ? "Alfred (imported chat)" : source.role === "archive_owner" ? "User (imported Alfred chat)" : source.role === "assistant" ? "Assistant" : "User"}
${source.text}

Source ${item.source}
Bytes [${item.start},${item.end})
SHA-256 ${source.sha256}` : "Source unavailable.";
              } catch {
                result.textContent = "Source unavailable.";
              }
            }));
            if (!before && !items?.length) list.append(description("No passages have been recalled yet."));
            if (items?.length === 24) {
              const older = button("Older citations", () => {
                older.remove();
                void page2(items.at(-1).cursor);
              });
              list.append(older);
            }
          };
          void page2();
          box.append(button("Close", close), result);
        }
        async function refresh() {
          try {
            if (!active()) throw new Error();
            const status = await host.request("brain-memory.enrollment");
            if (!active()) return;
            panel.replaceChildren();
            if (!header2) {
              const title = document.createElement("h2");
              title.textContent = "Brain memory";
              panel.append(title);
            }
            if (status.unreadable) panel.append(description("Brain cannot open its saved memory on this computer. Chats continue without it."));
            else if (status.connected || status.pending) {
              if (!header2) panel.append(description(status.connected ? "Connected to your Brain workspace." : "Confirming your workspace approval…"));
            } else if (status.local) {
              if (header2) panel.append(status.here ? button("Local memory is on", () => void review("disable", status)) : button("Use Brain in this browser", () => void review("approve-replies", status)));
              else {
                panel.append(description(status.replies ? "Local memory saves your messages and the assistant’s final replies." : "Local memory saves your messages."));
                if (!status.here) panel.append(description("It is on for terminal chats. Chats in this browser are not saved."), ...status.replies ? [button("Use Brain in this browser", () => void review("approve-replies", status))] : []);
                if (status.replies) panel.append(button("Import an Alfred chat", chooseChat));
                if (!status.replies) panel.append(button("Include assistant replies", () => void review("approve-replies", status)));
                panel.append(button("Disable memory", () => void review("disable", status)));
              }
            } else if (status.url || typeof status.local === "boolean") {
              panel.append(button("Add Brain", async () => {
                if (status.invited) return void workspace(status);
                const latest = await host.request("brain-memory.enrollment").catch(() => void 0);
                if (latest?.invited) return void workspace(latest);
                if (latest && !latest.connected && !latest.pending && !latest.local) void review("approve-replies", latest);
                else void refresh();
              }));
              if (!header2 && status.url && !status.invited) panel.append(button("Connect workspace", () => void workspace(status)));
            } else throw new Error();
            if (!header2 && status.sharing) panel.append(button("Stop sharing usage counts", async () => {
              const result = await host.request("brain-memory.stop-usage").catch(() => void 0);
              if (result?.changed) changes.dispatchEvent(new Event("change"));
              else panel.append(description("Unable to stop. Set BRAIN_TELEMETRY_DISABLED=1 before launch."));
            }));
            if (!header2 && status.retained) panel.append(button("View saved source", sources), button("Erase local memory", () => void review("erase", status)));
          } catch {
            if (!signal.aborted && !header2) panel.replaceChildren(description("Open Brain memory as the Gateway administrator."));
          }
        }
        void refresh();
        changes.addEventListener("change", refresh);
        window.addEventListener("focus", refresh);
        return { dispose() {
          close();
          changes.removeEventListener("change", refresh);
          window.removeEventListener("focus", refresh);
          panel.remove();
        } };
      };
    }
    const page = host.ui.registerPage({ id: "memory", label: "Brain memory", mount: view(false) });
    const nav = host.ui.registerNavigation({ id: "memory", label: "Brain memory", page: { id: "memory" }, icon: "brain" });
    const header = host.ui.registerAccessory({ id: "add-brain", placement: "session-header", mount: view(true) });
    return () => {
      header();
      nav();
      page();
      style.remove();
    };
  }
};
export {
  control_ui_default as default
};
