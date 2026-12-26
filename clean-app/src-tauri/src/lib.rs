use tauri_plugin_opener::OpenerExt;

#[tauri::command]
fn open_external(app: tauri::AppHandle, url: String) -> Result<(), String> {
    let allowed = ["https://", "http://", "mailto:", "tel:"];
    if !allowed.iter().any(|scheme| url.starts_with(scheme)) {
        return Err("Only http, https, mailto and tel links can be opened".into());
    }
    app.opener()
        .open_url(url, None::<&str>)
        .map_err(|error| error.to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![open_external])
        .run(tauri::generate_context!())
        .expect("error while running ToolBox");
}
