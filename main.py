"""
Virtual Physics Lab - Python backend (Flask)

這個後端使用 Python Flask 撰寫，負責：
1. 提供網站首頁與靜態檔案（HTML / CSS / JavaScript / assets）。
2. 提供 /api/health 狀態檢查，方便確認後端服務正常。
3. 提供 /api/report，由 Python 產生可下載的 HTML 實驗報告。

本專案不使用資料庫；使用者完成實驗後，可自行下載 CSV、JSON 或 HTML 報告。
"""

from datetime import datetime
from html import escape
from pathlib import Path
from typing import Any

from flask import Flask, Response, jsonify, request, send_from_directory

BASE_DIR = Path(__file__).resolve().parent

# static_folder 設為目前資料夾，讓 Flask 可以提供 css/js/assets 等靜態檔案。
app = Flask(__name__, static_folder=str(BASE_DIR), static_url_path="")


@app.get("/api/health")
def health_check():
    """確認 Python 後端是否正常運作。"""
    return jsonify({"status": "ok", "backend": "python-flask"})


@app.post("/api/report")
def generate_report():
    """由 Python 後端產生可下載的 HTML 實驗報告。"""
    payload: dict[str, Any] = request.get_json(silent=True) or {}

    title = str(payload.get("title") or "實驗報告")
    description = str(payload.get("description") or "")
    params = payload.get("params") or {}
    metrics = payload.get("metrics") or {}
    summary = str(payload.get("summary") or "")

    if not isinstance(params, dict):
        params = {}
    if not isinstance(metrics, dict):
        metrics = {}

    param_rows = "".join(
        f"<tr><th>{escape(str(key))}</th><td>{escape(str(value))}</td></tr>"
        for key, value in params.items()
    )
    metric_rows = "".join(
        f"<tr><th>{escape(str(key))}</th><td>{escape(str(value))}</td></tr>"
        for key, value in metrics.items()
    )

    html = f"""<!doctype html>
<html lang=\"zh-Hant\">
<head>
  <meta charset=\"utf-8\" />
  <title>{escape(title)} 報告</title>
  <style>
    body {{ font-family: system-ui, -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif; margin: 40px; line-height: 1.7; color: #0f172a; }}
    h1 {{ color: #2563eb; }}
    table {{ border-collapse: collapse; width: 100%; margin: 16px 0; }}
    th, td {{ border: 1px solid #cbd5e1; padding: 10px; text-align: left; }}
    th {{ background: #f1f5f9; width: 35%; }}
    .box {{ background: #fff7ed; border: 1px solid #fed7aa; padding: 14px; border-radius: 12px; }}
    .meta {{ color: #64748b; font-size: 14px; margin-top: 32px; }}
  </style>
</head>
<body>
  <h1>{escape(title)}</h1>
  <p>{escape(description)}</p>

  <h2>實驗參數</h2>
  <table>{param_rows or '<tr><td>無參數資料</td></tr>'}</table>

  <h2>模擬結果</h2>
  <table>{metric_rows or '<tr><td>無結果資料</td></tr>'}</table>

  <h2>結果摘要</h2>
  <div class=\"box\">{escape(summary)}</div>

  <p class=\"meta\">報告由 Python Flask 後端產生，產生時間：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
</body>
</html>"""
    return Response(html, mimetype="text/html; charset=utf-8")


@app.get("/")
def index():
    """回傳網站首頁。"""
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/<path:path>")
def static_or_fallback(path: str):
    """提供靜態檔案；若找不到檔案則回傳首頁。"""
    target = BASE_DIR / path
    if target.is_file():
        return send_from_directory(BASE_DIR, path)
    return send_from_directory(BASE_DIR, "index.html")
