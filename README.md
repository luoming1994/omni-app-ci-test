# Omni App (Tauri 2 Cross-Platform Template)

一套代码构建 **Windows / macOS / Android** 轻量原生应用（React 19 + TypeScript + Tailwind CSS v4 + Rust）。

## 1. 日常开发

```bash
# 桌面端开发（热重载）
npm run tauri dev

# Android 真机 / 模拟器开发（先插手机开启 USB 调试）
npm run tauri android dev
```

## 2. 打包构建

```bash
# macOS (.app / .dmg)
npm run tauri build

# Android (.apk / .aab，仅打包主流 arm64 可大幅加快速度)
npm run tauri android build -- --apk --target aarch64
```

## 3. 在 Parallels Desktop (Windows 11 ARM64) 构建 Windows 版

1. 在 Windows 虚拟机内安装：
   - **Node.js LTS**
   - **Rustup** (`rustup-init.exe`)
   - **Visual Studio Build Tools 2022**（勾选「使用 C++ 的桌面开发」+ 「ARM64 与 x64/x86 生成工具」）
   - Windows 11 默认已自带 **WebView2 Runtime**
2. 如果要生成通用 x64 安装包（兼容绝大多数 Windows PC）：
   ```powershell
   rustup target add x86_64-pc-windows-msvc
   ```
3. 强烈建议将 Rust 构建目录放在 Windows 本地 `C:\` 盘（避免共享 Mac 目录导致编译慢或文件锁冲突）：
   ```powershell
   $env:CARGO_TARGET_DIR="C:\tauri-target"
   npm ci
   # 打通用 x64 安装包（.msi / .exe，Windows 11 ARM64 也可直接转译运行测试）
   npm run tauri build -- --target x86_64-pc-windows-msvc
   # 或打 Windows ARM64 原生包
   npm run tauri build -- --target aarch64-pc-windows-msvc
   ```
