# 披薩多益 Pizza TOEIC — 法律頁面網站

「披薩多益」(Pizza TOEIC)App 的法律頁面靜態網站,提供隱私政策與使用條款,
供 App 內以 WebView 開啟,也可供 App Store / Google Play 上架時填寫連結。

- 技術:Next.js 16(App Router)+ TypeScript + Tailwind CSS v4
- 語言:繁體中文為主,每頁下方附英文版全文(以 `<details>` 收合)
- 行動裝置優先排版,支援深色 / 淺色模式,最大寬度 720px 置中

## 頁面

| 路徑       | 內容                                   |
| ---------- | -------------------------------------- |
| `/`        | App 簡介 + 前往隱私政策 / 使用條款連結 |
| `/privacy` | 隱私政策(中文 + English)             |
| `/terms`   | 使用條款(中文 + English)             |

主要檔案:

- `app/layout.tsx` — 全站 `<title>` / meta description 與語言設定
- `app/page.tsx` — 首頁
- `app/privacy/page.tsx`、`app/terms/page.tsx` — 法律頁
- `app/_components/` — 共用版型(`LegalPage`、`SiteFooter`)與常數(`site.ts`)
- `app/globals.css` — 主題色與長文排版樣式

要更新聯絡 email、App 名稱或「最後更新日期」,改 `app/_components/site.ts` 一處即可。

## 本機開發

需要 Node.js 18.18 以上(建議 20+)。

```bash
npm install      # 安裝相依套件(首次)
npm run dev      # 啟動開發伺服器
```

開啟 http://localhost:3000 即可看到首頁,並可瀏覽 `/privacy` 與 `/terms`。
存檔後頁面會自動熱更新。

其他指令:

```bash
npm run build    # 產生正式版靜態輸出
npm run start    # 以正式版模式在本機執行 build 後的網站
npm run lint     # ESLint 檢查
```

> Windows 備註:若 `npm run build` 出現 `Cannot find module '...lightningcss.win32-x64-msvc.node'`,
> 這是 npm 對平台原生套件的已知問題,執行一次
> `npm install lightningcss-win32-x64-msvc @tailwindcss/oxide-win32-x64-msvc` 即可修復。

## 部署到 Vercel

此網站為純靜態頁面,Vercel 會自動偵測為 Next.js 專案,零設定即可部署。

### 方式 A:用 Vercel 網站(推薦,最簡單)

1. 把專案推上 GitHub / GitLab / Bitbucket 的一個 repo。
2. 登入 [vercel.com](https://vercel.com),點 **Add New… → Project**。
3. 選擇剛剛的 repo,匯入。
4. Framework Preset 會自動顯示 **Next.js**;Build Command、Output 保持預設,
   本專案不需要任何環境變數。
5. 點 **Deploy**,等待建置完成即取得網址(例如 `https://pizzatoeicweb.vercel.app`)。
6. 之後每次 push 到主分支,Vercel 會自動重新部署。

### 方式 B:用 Vercel CLI

```bash
npm i -g vercel      # 安裝 CLI(首次)
vercel               # 首次會引導登入與建立專案,產生 Preview 部署
vercel --prod        # 正式部署到 Production
```

### 設定自訂網域(選用)

在 Vercel 專案的 **Settings → Domains** 加入你的網域(例如
`legal.pizzatoeic.com`),依指示於 DNS 供應商新增對應記錄即可。

### 提供給 App / 商店的連結

部署完成後,把下列網址填入 App 內 WebView 與 App Store / Google Play 的
隱私政策欄位:

- 隱私政策:`https://<你的網域>/privacy`
- 使用條款:`https://<你的網域>/terms`
