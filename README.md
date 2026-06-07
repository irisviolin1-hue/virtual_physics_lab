# Virtual Physics Lab｜線上虛擬物理實驗室

Virtual Physics Lab 是一套以瀏覽器操作的物理模擬平台，提供使用者調整參數、觀察動畫、查看圖表與下載實驗資料的功能。系統支援多種高中物理與普通物理常見主題，例如自由落體、拋體運動、單擺、一維碰撞、彈簧振子、斜面運動、圓周運動、波動、薄透鏡、折射、歐姆定律、浮力與理想氣體。

本版本加入 **Python FastAPI 後端**，可滿足專題中「後端需使用 Python」的要求。後端負責網站服務、API 狀態檢查與 HTML 報告產生；前端負責即時動畫、參數互動與圖表呈現。系統不使用資料庫，使用者完成實驗後可自行下載資料與報告。

## 功能特色

- 多種互動式物理實驗
- 可調整實驗參數
- SVG 動態模擬動畫
- 即時圖表與數據分析
- 實驗原理與公式說明
- CSV、JSON、HTML 報告下載
- Python FastAPI 後端
- 不使用資料庫，不保存使用者資料

## 專案結構

```text
virtual_physics_lab/
├── main.py                 # Python FastAPI 後端主程式
├── requirements.txt        # Python 套件清單
├── runtime.txt             # Render 使用的 Python 版本
├── Procfile                # Render 啟動指令
├── index.html              # 前端主畫面
├── README.md               # 專案說明
├── css/
│   └── styles.css          # 網頁樣式
├── js/
│   └── app.js              # 前端互動、模擬動畫與圖表
├── assets/
│   └── icons/
│       └── atom.svg        # 網站 icon
└── docs/
    ├── deploy-render-python-backend.md
    └── project-overview.md
```

## 本地端執行方式

安裝 Python 套件：

```bash
pip install -r requirements.txt
```

啟動後端：

```bash
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

開啟網站：

```text
http://127.0.0.1:8000
```

後端 API 文件：

```text
http://127.0.0.1:8000/docs
```

## Render 部署方式

這個版本要部署成 **Web Service**，不是 Static Site。

Render 設定如下：

```text
New → Web Service
Language：Python
Build Command：pip install -r requirements.txt
Start Command：uvicorn main:app --host 0.0.0.0 --port $PORT
Instance Type：Free
Environment Variables：不用填
```

部署成功後，Render 會提供一個公開網址，使用者只要打開該網址即可使用平台。

## 後端 API

| API | 方法 | 說明 |
|---|---|---|
| `/` | GET | 回傳網站首頁 |
| `/api/health` | GET | 檢查 Python 後端是否正常 |
| `/api/report` | POST | 由 Python 後端產生 HTML 實驗報告 |

## 系統定位

本平台定位為線上虛擬物理實驗環境，提供沒有實體器材或實驗空間的使用者進行物理現象模擬。使用者可以在瀏覽器中調整實驗參數，觀察動畫與圖表，並下載自己的實驗結果作為後續分析與報告整理使用。
