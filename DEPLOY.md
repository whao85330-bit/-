# Design QA Netlify 部署说明

## 推荐方式：GitHub + Netlify

这个项目包含 Netlify Function：

- `/api/figma-node`
- `netlify/functions/figma-node.mjs`

因此推荐使用 GitHub 仓库连接 Netlify 部署，才能让「读取 Figma 图层」在线上可用。

## Netlify 设置

- Build command：留空
- Publish directory：`.`
- Functions directory：`netlify/functions`

项目已包含 `netlify.toml`，Netlify 通常会自动识别这些设置。

## 部署步骤

1. 将 `ui-codex-v2` 文件夹上传到 GitHub 仓库。
2. 打开 Netlify。
3. 点击 `Add new site`。
4. 选择 `Import an existing project`。
5. 连接 GitHub 仓库。
6. 确认发布目录为 `.`。
7. 点击部署。

## 注意

Netlify 拖拽上传适合纯静态页面，但可能无法正确启用 Function。  
如果只拖拽上传，网站页面可以打开，但 Figma API 读取图层功能可能不可用。
