// src/control-ui.ts
var control_ui_default = {
  id: "brain-memory",
  activate(host) {
    function view(header2) {
      return (container, { signal }) => {
        const panel = document.createElement(header2 ? "span" : "section");
        const status = document.createElement("p");
        const action = document.createElement("a");
        action.textContent = "Add Brain";
        action.target = "_blank";
        action.rel = "noopener noreferrer";
        action.hidden = true;
        if (!header2) {
          const title = document.createElement("h2");
          title.textContent = "Brain memory";
          status.textContent = "Checking this profile’s connection…";
          panel.append(title, status);
        }
        panel.append(action);
        container.append(panel);
        async function refresh() {
          try {
            if (!host.connection.canAdmin) throw new Error();
            const result = await host.request("brain-memory.enrollment");
            if (signal.aborted) return;
            action.hidden = true;
            if (result.connected) {
              status.textContent = "Connected. Start a fresh personal TUI chat to recall earlier messages.";
              return;
            }
            if (result.pending) {
              status.textContent = "Confirming this profile’s approval…";
              return;
            }
            if (!result.url) throw new Error();
            const target = new URL(result.url);
            if (target.protocol !== "https:" && !(target.protocol === "http:" && target.hostname === "127.0.0.1") || target.username || target.password || target.pathname !== "/pair/native") throw new Error();
            status.textContent = "Connect your personal OpenClaw TUI to your workspace invitation.";
            action.href = target.href;
            action.hidden = false;
          } catch {
            if (!signal.aborted) {
              action.hidden = true;
              status.textContent = "Open this page as the Gateway administrator to check the connection.";
            }
          }
        }
        action.addEventListener("click", async (event) => {
          event.preventDefault();
          if (action.hidden || !host.connection.canAdmin) return;
          const tab = window.open("about:blank", "_blank");
          if (tab) tab.opener = null;
          try {
            const { url } = await host.request("brain-memory.open");
            if (signal.aborted || !url) throw new Error();
            const target = new URL(url), approved = new URL(action.href);
            if (target.href !== approved.href && !(target.origin === approved.origin && !target.username && !target.password && target.pathname === "/pair/invite/approve" && !target.search && /^#[A-Za-z0-9_-]{43}$/.test(target.hash))) throw new Error();
            if (tab) tab.location.replace(target.href);
            else window.location.assign(target.href);
          } catch {
            tab?.close();
            status.textContent = "The workspace invitation for this profile is unavailable.";
            if (header2) panel.append(status);
          }
        });
        void refresh();
        window.addEventListener("focus", refresh);
        return { dispose() {
          window.removeEventListener("focus", refresh);
          panel.remove();
        } };
      };
    }
    const page = host.ui.registerPage({ id: "memory", label: "Brain memory", mount: view(false) });
    const navigation = host.ui.registerNavigation({ id: "memory", label: "Brain memory", page: { id: "memory" }, icon: "brain" });
    const header = host.ui.registerAccessory({ id: "add-brain", placement: "session-header", mount: view(true) });
    return () => {
      header();
      navigation();
      page();
    };
  }
};
export {
  control_ui_default as default
};
