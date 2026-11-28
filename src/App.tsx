import { useEffect, useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import {
  Cpu,
  Home,
  Layers,
  Settings,
  Smartphone,
  Sparkles,
  Monitor,
  Send,
} from "lucide-react";
import "./App.css";

interface RuntimeInfo {
  os: string;
  arch: string;
  family: string;
  version: string;
}

type TabKey = "home" | "workspace" | "settings";

const NAV_ITEMS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: "home", label: "概览", icon: Home },
  { key: "workspace", label: "工作台", icon: Layers },
  { key: "settings", label: "设置", icon: Settings },
];

function App() {
  const [activeTab, setActiveTab] = useState<TabKey>("home");
  const [runtime, setRuntime] = useState<RuntimeInfo | null>(null);
  const [name, setName] = useState("");
  const [greetMsg, setGreetMsg] = useState("");

  useEffect(() => {
    invoke<RuntimeInfo>("get_runtime_info")
      .then(setRuntime)
      .catch(() => {
        setRuntime({
          os: "web-preview",
          arch: "browser",
          family: "web",
          version: "0.1.0",
        });
      });
  }, []);

  async function handleGreet(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim() || "Tauri 2";
    try {
      const res = await invoke<string>("greet", { name: trimmed });
      setGreetMsg(res);
    } catch {
      setGreetMsg(`Hello, ${trimmed}! (Browser Preview)`);
    }
  }

  return (
    <div className="flex h-full w-full flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 md:flex-row">
      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-slate-200/80 bg-white/80 p-4 backdrop-blur dark:border-slate-800 dark:bg-slate-900/70 md:flex">
        <div className="mb-6 flex items-center gap-2.5 px-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold leading-tight">Omni App</div>
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Win · macOS · Android
            </div>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-400"
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/70"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </nav>

        {runtime && (
          <div className="rounded-xl border border-slate-200/70 bg-slate-50/80 p-3 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400">
            <div className="font-medium text-slate-700 dark:text-slate-300">
              {runtime.os} / {runtime.arch}
            </div>
            <div className="mt-0.5">v{runtime.version}</div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="safe-top flex items-center justify-between border-b border-slate-200/80 bg-white/80 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80 md:hidden">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-base font-semibold">Omni App</span>
          </div>
          {runtime && (
            <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {runtime.os}
            </span>
          )}
        </header>

        <main className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="mx-auto max-w-3xl space-y-6">
            {activeTab === "home" && (
              <>
                <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                  <h1 className="text-xl font-semibold tracking-tight md:text-2xl">
                    Tauri 2 跨端模板已就绪
                  </h1>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    一套代码同时构建 Windows、macOS 与 Android
                    原生应用：前端基于 React + Tailwind CSS，后端核心逻辑由 Rust
                    原生驱动。
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Monitor className="h-4 w-4 text-indigo-500" />
                        运行系统
                      </div>
                      <div className="mt-1.5 text-base font-semibold">
                        {runtime?.os ?? "..."}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Cpu className="h-4 w-4 text-emerald-500" />
                        CPU 架构
                      </div>
                      <div className="mt-1.5 text-base font-semibold">
                        {runtime?.arch ?? "..."}
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-50 p-3.5 dark:bg-slate-800/60">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <Smartphone className="h-4 w-4 text-amber-500" />
                        平台族 / 版本
                      </div>
                      <div className="mt-1.5 text-base font-semibold">
                        {runtime ? `${runtime.family} · v${runtime.version}` : "..."}
                      </div>
                    </div>
                  </div>
                </section>

                <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                  <h2 className="text-base font-semibold">
                    Rust 原生桥接测试 (IPC Command)
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    输入任意文本，验证前端调用 Rust 后端命令。
                  </p>
                  <form
                    onSubmit={handleGreet}
                    className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                  >
                    <input
                      value={name}
                      onChange={(e) => setName(e.currentTarget.value)}
                      placeholder="输入你的名字..."
                      className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:focus:border-indigo-400"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-indigo-500 active:scale-[0.98]"
                    >
                      <Send className="h-4 w-4" />
                      调用 Rust
                    </button>
                  </form>
                  {greetMsg && (
                    <div className="mt-3 rounded-xl bg-indigo-50 px-4 py-3 text-sm text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">
                      {greetMsg}
                    </div>
                  )}
                </section>
              </>
            )}

            {activeTab === "workspace" && (
              <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-semibold">工作台</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  桌面端自动使用左侧边栏导航，移动端自动切换为底部 Tab
                  栏，并已启用 Safe Area 适配刘海屏与底部手势条。
                </p>
              </section>
            )}

            {activeTab === "settings" && (
              <section className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-lg font-semibold">设置</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  界面已自动跟随系统浅色 / 深色主题，可在{" "}
                  <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-slate-800">
                    src-tauri/src/lib.rs
                  </code>{" "}
                  中扩展本地存储、文件系统或网络插件。
                </p>
              </section>
            )}
          </div>
        </main>

        {/* Mobile Bottom Tab Bar */}
        <nav className="safe-bottom grid grid-cols-3 border-t border-slate-200/80 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 md:hidden">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const active = activeTab === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-xs font-medium transition-colors ${
                  active
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-slate-500 dark:text-slate-400"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export default App;
