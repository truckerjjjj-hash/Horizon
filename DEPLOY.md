# Horizon 部署说明（ai.trycraft.uk）

这是 [Thysrael/Horizon](https://github.com/Thysrael/Horizon) 的一个 fork，改造成「零服务器」的个人新闻雷达。

## 整体结构

```
GitHub Actions（每天 07:00 北京时间自动跑）
   └─ 抓取信源 → DeepSeek 打分筛选 → 生成中文简报
        └─ 写入 docs/_posts/ 和 data/summaries/，提交回 main
             └─ site/build.py 生成静态站点
                  └─ 推送到 gh-pages 分支
                       └─ Cloudflare Pages 把它发布到 ai.trycraft.uk
```

没有服务器需要维护，也不用装任何东西。整条链路里你只需要动两处：

| 想改什么 | 改哪里 |
|---|---|
| 信源、模型、筛选阈值、每天最多几条 | `data/config.json` |
| 界面样式、配色、布局 | `site/static/style.css`、`site/templates/base.html` |

改完 push 到 `main`，站点会自动重新构建发布。

## 首次部署步骤

1. **加 DeepSeek Key**：仓库 → Settings → Secrets and variables → Actions → New repository secret
   - Name：`DEEPSEEK_API_KEY`
   - Value：你的 DeepSeek API Key

2. **手动跑第一轮**：仓库 → Actions → Horizon Daily → Run workflow
   第一次跑完，站点就有内容了。

3. **Cloudflare Pages**：Workers & Pages → Create → Pages → Connect to Git → 选这个仓库
   - Framework preset：`None`
   - Build command：**留空**
   - Build output directory：`/`
   - Production branch：`gh-pages`

4. **绑定域名**：Pages 项目 → Custom domains → Add `ai.trycraft.uk`
   Cloudflare 会自动加好 DNS 记录和 HTTPS 证书。

## 常用操作

- **手动触发一次**：Actions → Horizon Daily → Run workflow（可填抓取小时数）
- **只看某天**：网址是 `/{语言}/{日期}/`，例如 `/zh/2026-12-29/`
- **归档**：`/archive/`
- **订阅**：`/feed-zh.xml`

## 关于站点生成器

原版 Horizon 用 Jekyll（Ruby）发布到 GitHub Pages。这里换成了 `site/build.py`：

- 只依赖 Python + `markdown`，不需要 Ruby
- 产物是纯静态文件，任何静态托管都能用
- 界面完全自定义（不依赖 Cayman 主题）

`docs/` 里原有的 Jekyll 文件（`_config.yml`、`_includes/`、`index.md` 等）保留未删，只是不再被使用，
这样以后合并上游更新更省事。

## 常见问题

**定时任务不跑了？**
GitHub 会在仓库 60 天没有任何活动后暂停定时任务。Horizon 每天都会提交简报，所以正常情况下不会停。
如果真的停了，去 Actions 页面点一下启用即可。

**想加英文版？**
把 `data/config.json` 里的 `"languages": ["zh"]` 改成 `["zh", "en"]`，站点会自动生成两种语言和语言切换器。

**DeepSeek 额度不够？**
在 `data/config.json` 里把 `digest.max_items` 调小，或者把 `processing.profile_settings` 里的
`threshold` 调高（只保留更重要的内容），都能明显减少调用量。
