#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::fs;
use std::path::PathBuf;
use tauri::{http::Response, WebviewUrl, WebviewWindowBuilder};

const EMBEDDED_HTML: &str = include_str!("../../dist/nightingale_handbook.html");

fn external_html_candidates() -> Vec<PathBuf> {
    let mut paths = Vec::new();
    if let Ok(exe) = std::env::current_exe() {
        if let Some(dir) = exe.parent() {
            paths.push(dir.join("nightingale_handbook.html"));
        }
    }
    if let Ok(local_app_data) = std::env::var("LOCALAPPDATA") {
        paths.push(
            PathBuf::from(local_app_data)
                .join("Nightingale Guides")
                .join("nightingale_handbook.html"),
        );
    }
    paths
}

fn load_best_html() -> String {
    for path in external_html_candidates() {
        if let Ok(content) = fs::read_to_string(&path) {
            if content.trim_start().starts_with("<!DOCTYPE html>")
                && content.contains("Nightingale Dungeon")
            {
                return content;
            }
        }
    }
    EMBEDDED_HTML.to_string()
}

#[tauri::command]
fn save_update(html: String) -> Result<String, String> {
    if !html.trim_start().starts_with("<!DOCTYPE html>") || !html.contains("Nightingale Dungeon") {
        return Err("Invalid handbook HTML payload.".to_string());
    }

    for path in external_html_candidates() {
        if let Some(parent) = path.parent() {
            let _ = fs::create_dir_all(parent);
        }
        if fs::write(&path, &html).is_ok() {
            return Ok(path.to_string_lossy().to_string());
        }
    }

    Err("Could not write update file next to the app or in LocalAppData.".to_string())
}

fn main() {
    tauri::Builder::default()
        .register_uri_scheme_protocol("handbook", |_ctx, _req| {
            let html = load_best_html();
            Response::builder()
                .status(200)
                .header("Content-Type", "text/html; charset=utf-8")
                .body(html.into_bytes())
                .unwrap()
        })
        .invoke_handler(tauri::generate_handler![save_update])
        .setup(|app| {
            let url = WebviewUrl::CustomProtocol("handbook://localhost/index.html".parse().unwrap());
            WebviewWindowBuilder::new(app, "main", url)
                .title("Nightingale Guides")
                .inner_size(1380.0, 770.0)
                .min_inner_size(900.0, 620.0)
                .resizable(true)
                .build()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Nightingale Guides");
}
