# Vue 專案

[English](README.md)

一個可以直接開始開發的 [Vue 3](https://vuejs.org/) 與 TypeScript 小專案，使用 [Vite](https://vite.dev/) 建置，包含示範頁面、
測試，以及使用 nginx 的 Dockerfile。建立後就能執行，不需要先填任何設定。

## 執行

需要先安裝 [Node.js](https://nodejs.org/) 24 以上，CI job 與容器使用 26。

```bash
npm install
npm run dev
```

接著開啟 <http://localhost:5173/>。

## 開發

| 想做的事 | 做法 |
|---|---|
| 修改頁面 | 修改 `src/App.vue` |
| 執行測試 | `npm test`；要在每次修改後自動重跑，請用 `npx vitest`。測試放在 `tests/` |
| 檢查型別並建置 | `npm run build`，結果在 `dist/` |
| 新增套件 | `npm install <套件>`，並一起提交 `package-lock.json` |
| 開發時呼叫 API | 在 `vite.config.ts` 設定 [`server.proxy`](https://vite.dev/config/server-options#server-proxy) |
| 放在子路徑，例如 `/app/` | 在 `vite.config.ts` 設定 [`base`](https://vite.dev/config/shared-options#base)，否則頁面會是空白 |
| 新增其他頁面 | 安裝 [Vue Router](https://router.vuejs.org/)。`nginx.conf` 已設定讓所有路徑都進入這個應用程式 |

## 用容器執行

```bash
docker build -t vue-app .
docker run --rm -p 8080:8080 vue-app
```

接著開啟 <http://localhost:8080/>。nginx 不使用 root 執行。容器的健康檢查會呼叫 `/health`，由 `nginx.conf` 回應。

`.dockerignore` 只放行列出的檔案。在根目錄新增建置需要的檔案或目錄時，請一起加進去。

## III DevOps 的 CI/CD

這個範本需要 III DevOps 0.5.0 以上。較舊的版本無法啟動 pipeline，請刪掉 `.gitlab-ci.yml` 裡有 `plugin-ci` 的那一行。

| 檔案 | 用途 |
|---|---|
| `.jobs/test.gitlab-ci.yml` | 每次推送時執行測試與建置。自己的 job 也請放在 `.jobs/` |
| `.gitlab-ci.yml` | 引入平台與各項掃描的 job。使用「**重設 GitLab CI**」會還原成平台的版本 |
| `iiidevops/` | 由平台使用，請保留 |

SonarQube、Semgrep 等掃描請在平台的「**Pipeline 設定**」開啟，不用修改這些檔案。

測試和掃描同時開始，建置與部署的 job 在它們之後才執行。**測試失敗時，不會建置，也不會部署**。從 III DevOps 0.6.0
起，掃描出錯只會顯示警告；更早的版本，有些掃描出錯會讓 pipeline 停下來，不會建置，也不會部署。

只有 SonarQube 掃描會等測試跑完，並讀取測試的覆蓋率，所以測試失敗時不會掃描。它用名稱尋找測試的 job，請保留
`sonarqube::coverage` 這個名稱。沒有開啟 SonarQube 時，這個 job 照樣執行。III DevOps 0.6.0 之前的版本，掃描不會等測試，覆蓋率會是 0%。

## 授權

範本採用 [MIT 授權](LICENSE)；您自己加上的程式要用什麼授權，由您決定。
