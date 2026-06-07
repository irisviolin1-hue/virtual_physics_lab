# Render Python Web Service 部署說明

本專案包含 Python FastAPI 後端，因此 Render 部署時請選擇 **Web Service**，不要選 Static Site。

## 部署步驟

1. 將本專案上傳到 GitHub。
2. 到 Render 選擇：

```text
New → Web Service
```

3. 連接 GitHub repo。
4. 設定以下欄位：

```text
Language：Python
Build Command：pip install -r requirements.txt
Start Command：uvicorn main:app --host 0.0.0.0 --port $PORT
Instance Type：Free
```

5. Environment Variables 不需要填。
6. 按下 Deploy Web Service。

## 部署完成後

Render 會提供一個網址，例如：

```text
https://virtual-physics-lab.onrender.com
```

使用者打開這個網址即可使用系統。

## 注意事項

- 本專案不使用資料庫，因此不需要 Neon、PostgreSQL 或其他資料庫服務。
- 實驗結果不會保存到雲端，使用者需自行下載 CSV、JSON 或 HTML 報告。
- 免費 Render Web Service 若長時間無人使用，可能會進入休眠；再次開啟時需等待數十秒喚醒。
