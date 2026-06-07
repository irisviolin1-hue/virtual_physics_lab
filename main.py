"""
Virtual Physics Lab - Python backend

這個後端使用 FastAPI 撰寫，負責：
1. 提供網站首頁與靜態檔案（HTML / CSS / JavaScript / assets）。
2. 提供 API 狀態檢查，方便確認後端服務正常。
3. 提供 HTML 實驗報告產生 API，前端下載報告時會呼叫這個 Python API。

本專案刻意不使用資料庫，因此不會保存使用者資料。
"""

from datetime import datetime
from html import escape
from pathlib import Path
from typing import Any

from fastapi import FastAPI
from fastapi.responses import FileResponse, HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

BASE_DIR = Path(__file__).resolve().parent

app = FastAPI(
    title="Virtual Physics Lab Backend",
    description="Python backend for serving the virtual physics lab and generating downloadable reports.",
    version="1.0.0",
)

# 將前端靜態資源交由 Python 後端提供。
app.mount("/css", StaticFiles(directory=BASE_DIR / "css"), name="css")
app.mount("/js", StaticFiles(directory=BASE_DIR / "js"), name="js")
app.mount("/assets", StaticFiles(directory=BASE_DIR / "assets"), name="assets")
app.mount("/docs", StaticFiles(directory=BASE_DIR / "docs"), name="docs")


class ReportRequest(BaseModel):
    """前端送到後端的報告資料格式。"""

    title: str = Field(default="實驗報告")
    description: str = Field(default="")
    params: dict[str, Any] = Field(default_factory=dict)
    metrics: dict[str, Any] = Field(default_factory=dict)
    summary: str = Field(default="")


@app.get("/api/health")
def health_check() -> dict[str, str]:
    """確認 Python 後端是否正常運作。"""
    return {"status": "ok", "backend": "python-fastapi"}


@app.post("/api/report", response_class=HTMLResponse)
def generate_report(payload: ReportRequest) -> HTMLResponse:
    """由 Python 後端產生可下載的 HTML 實驗報告。"""

    param_rows = "".join(
        f"<tr><th>{escape(str(key))}</th><td>{escape(str(value))}</td></tr>"
        for key, value in payload.params.items()
    )
    metric_rows = "".join(
        f"<tr><th>{escape(str(key))}</th><td>{escape(str(value))}</td></tr>"
        for key, value in payload.metrics.items()
    )

    html = f"""<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8" />
  <title>{escape(payload.title)} 報告</title>
  <style>
    body {{ font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 40px; line-height: 1.7; color: #0f172a; }}
    h1 {{ color: #2563eb; }}
    table {{ border-collapse: collapse; width: 100%; margin: 16px 0; }}
    th, td {{ border: 1px solid #cbd5e1; padding: 10px; text-align: left; }}
    th {{ background: #f1f5f9; width: 35%; }}
    .box {{ background: #fff7ed; border: 1px solid #fed7aa; padding: 14px; border-radius: 12px; }}
    .meta {{ color: #64748b; font-size: 14px; margin-top: 32px; }}
  </style>
</head>
<body>
  <h1>{escape(payload.title)}</h1>
  <p>{escape(payload.description)}</p>

  <h2>實驗參數</h2>
  <table>{param_rows or '<tr><td>無參數資料</td></tr>'}</table>

  <h2>模擬結果</h2>
  <table>{metric_rows or '<tr><td>無結果資料</td></tr>'}</table>

  <h2>結果摘要</h2>
  <div class="box">{escape(payload.summary)}</div>

  <p class="meta">報告由 Python FastAPI 後端產生，產生時間：{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
</body>
</html>"""
    return HTMLResponse(content=html)


@app.get("/")
def index() -> FileResponse:
    """回傳網站首頁。"""
    return FileResponse(BASE_DIR / "index.html")


@app.get("/{path:path}")
def spa_fallback(path: str):
    """處理使用者直接輸入網址時的前端頁面回退。"""
    target = BASE_DIR / path
    if target.is_file():
        return FileResponse(target)
    return FileResponse(BASE_DIR / "index.html")
