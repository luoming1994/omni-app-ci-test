use serde::Serialize;

#[derive(Serialize)]
struct RuntimeInfo {
    os: &'static str,
    arch: &'static str,
    family: &'static str,
    version: &'static str,
}

#[tauri::command]
fn greet(name: &str) -> String {
    format!(
        "你好，{}！来自 Rust ({}/{}) 的响应。",
        name,
        std::env::consts::OS,
        std::env::consts::ARCH
    )
}

#[tauri::command]
fn get_runtime_info() -> RuntimeInfo {
    RuntimeInfo {
        os: std::env::consts::OS,
        arch: std::env::consts::ARCH,
        family: std::env::consts::FAMILY,
        version: env!("CARGO_PKG_VERSION"),
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![greet, get_runtime_info])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
