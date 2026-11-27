# 考研大纲答题系统（你的版本 · 已修复图标 bug）

单文件网页应用，数据保存在浏览器本地（localStorage），不需要服务器。

## 文件（全部放仓库根目录）

| 文件 | 说明 |
|---|---|
| `index.html` | 主程序（已修复：4 个 tab 按钮缺 `>` 导致 PC 端图标超大） |
| `manifest.json` | 让手机能"安装到桌面" |
| `sw.js` | 离线缓存 |
| `icon-192.png` / `icon-512.png` / `icon-maskable-512.png` | 桌面图标 |

⚠️ `index.html` 必须在仓库根目录，不能放子文件夹。

## 部署到 GitHub Pages

1. 仓库里点 **Add file → Upload files**，把上面 6 个文件拖进去（同名会覆盖，正常）
2. **Commit changes**
3. `Settings` → 左侧 `Pages` → Source 选 `Deploy from a branch` → 分支 `main`、目录 `/ (root)` → **Save**
4. 等 1 分钟，访问 `https://<用户名>.github.io/<仓库名>/`

## 这次修了什么

- `index.html` 里 4 个顶部 tab 按钮写成 `onclick="switchView('quiz')"<span ...`，少了 `>`；
  浏览器把 `<span class="ic">` 当成了属性，图标 SVG 失去尺寸约束，在 PC 端撑成 300×150 的巨型图标。
- 已补上 `>`，并把 CSS 选择器从 `.tab .ic svg` 改为 `.tab svg`（不再依赖那层包裹），以后同类手误不会再把图标撑大。

## 注意

- 数据只存在当前浏览器：换浏览器、清缓存、换域名都会丢，定期用「题库 → 导出」备份。
- 改了 `index.html` 后，把 `sw.js` 第一行的 `kaoyan-quiz-v49` 改成 `v50`、`v51`，已安装的用户才会更新。
